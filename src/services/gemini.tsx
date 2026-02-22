import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: apiKey || "" });

export const geminiModel = "gemini-3-flash-preview";

export const parseResume = async (text: string) => {
  const response = await ai.models.generateContent({
    model: geminiModel,
    contents: `Extract skills, experience level, domain, and weak areas from the following resume text. Return as JSON.
    Resume Text: ${text}`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          skills: { type: Type.ARRAY, items: { type: Type.STRING } },
          experienceLevel: { type: Type.STRING },
          domain: { type: Type.STRING },
          weakAreas: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["skills", "experienceLevel", "domain", "weakAreas"],
      },
    },
  });
  return JSON.parse(response.text || "{}");
};

export const getSkillDurability = async (skills: string[]) => {
  const response = await ai.models.generateContent({
    model: geminiModel,
    contents: `For each of these skills: ${skills.join(", ")}, provide:
    1. Market demand score (0-100)
    2. Automation risk (0-100)
    3. Future growth trend (Rising, Stable, Declining)
    4. Final durability score (0-100)
    5. Category (High Durability, Moderate Risk, High Obsolescence Risk)
    Return as a JSON array of objects.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            skill: { type: Type.STRING },
            demandScore: { type: Type.NUMBER },
            automationRisk: { type: Type.NUMBER },
            trend: { type: Type.STRING },
            durabilityScore: { type: Type.NUMBER },
            category: { type: Type.STRING },
          },
          required: ["skill", "demandScore", "automationRisk", "trend", "durabilityScore", "category"],
        },
      },
    },
  });
  return JSON.parse(response.text || "[]");
};

export const getSunriseSunsetSkills = async (domain: string) => {
  const response = await ai.models.generateContent({
    model: geminiModel,
    contents: `For the domain "${domain}", identify:
    1. 5 Declining (Sunset) skills
    2. 5 Emerging (Sunrise) skills
    Provide a brief explanation for each. Return as JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          sunset: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { skill: { type: Type.STRING }, explanation: { type: Type.STRING } },
            },
          },
          sunrise: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: { skill: { type: Type.STRING }, explanation: { type: Type.STRING } },
            },
          },
        },
        required: ["sunset", "sunrise"],
      },
    },
  });
  return JSON.parse(response.text || "{}");
};

export const getCareerRoadmap = async (skills: string[], domain: string) => {
  const response = await ai.models.generateContent({
    model: geminiModel,
    contents: `Generate a 30-60-90 day career pivot roadmap for someone in "${domain}" with skills: ${skills.join(", ")}.
    Focus on stabilizing current skills, expanding into emerging areas, and a final pivot strategy. Return as JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          day30: { type: Type.STRING, description: "30 Day Stabilization Plan" },
          day60: { type: Type.STRING, description: "60 Day Skill Expansion Plan" },
          day90: { type: Type.STRING, description: "90 Day Career Pivot Strategy" },
        },
        required: ["day30", "day60", "day90"],
      },
    },
  });
  return JSON.parse(response.text || "{}");
};

export const getJobAlignment = async (skills: string[], domain: string) => {
  const response = await ai.models.generateContent({
    model: geminiModel,
    contents: `Based on skills: ${skills.join(", ")} and domain: ${domain}, suggest:
    1. 5 relevant job roles
    2. Match percentage for each
    3. Missing skills for each
    4. Suggested upgrades
    Return as JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            role: { type: Type.STRING },
            matchPercentage: { type: Type.NUMBER },
            missingSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestedUpgrades: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["role", "matchPercentage", "missingSkills", "suggestedUpgrades"],
        },
      },
    },
  });
  return JSON.parse(response.text || "[]");
};

export const getInterviewPrep = async (skills: string[], domain: string) => {
  const response = await ai.models.generateContent({
    model: geminiModel,
    contents: `Generate interview preparation material for a candidate in "${domain}" with skills: ${skills.join(", ")}.
    Include:
    1. 5 technical questions
    2. 3 scenario-based questions
    3. 3 behavioral questions
    4. Weak area suggestions
    Return as JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          technical: { type: Type.ARRAY, items: { type: Type.STRING } },
          scenario: { type: Type.ARRAY, items: { type: Type.STRING } },
          behavioral: { type: Type.ARRAY, items: { type: Type.STRING } },
          weakAreaSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["technical", "scenario", "behavioral", "weakAreaSuggestions"],
      },
    },
  });
  return JSON.parse(response.text || "{}");
};

export const chatWithMentor = async (history: any[], message: string, context: any) => {
  const chat = ai.chats.create({
    model: geminiModel,
    config: {
      systemInstruction: `You are the Vanguard AI Career Twin, an intelligent career mentor. 
      You have access to the user's career profile: ${JSON.stringify(context)}.
      Provide strategic advice on skill durability, career pivots, and market trends. 
      Be encouraging but realistic about automation risks.`,
    },
  });

  // Convert history to Gemini format if needed, but for simplicity we'll just send the message
  // In a real app, you'd pass the full history.
  const response = await chat.sendMessage({ message });
  return response.text;
};
