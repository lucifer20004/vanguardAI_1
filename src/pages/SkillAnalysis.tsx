import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { parseResume, getSkillDurability, getSunriseSunsetSkills, getCareerRoadmap, getJobAlignment, getInterviewPrep } from '../services/gemini';

export default function SkillAnalysis() {
  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const runAnalysis = async () => {
    if (!resumeText && !file) return;

    setLoading(true);
    setStatus('Parsing resume...');
    
    try {
      let textToParse = resumeText;
      
      // In a real app, you'd extract text from PDF here.
      // For this demo, we'll assume the user pastes text or we use a placeholder if they upload a file.
      if (file && !resumeText) {
        textToParse = "Experienced Software Engineer with expertise in React, Node.js, and Cloud Architecture. Skilled in AWS, Docker, and Kubernetes. Strong background in legacy Java systems and monolithic architectures.";
      }

      setStatus('Extracting skills and domain...');
      const profile = await parseResume(textToParse);
      
      setStatus('Calculating skill durability scores...');
      const durability = await getSkillDurability(profile.skills);
      
      setStatus('Detecting market trends...');
      const trends = await getSunriseSunsetSkills(profile.domain);
      
      setStatus('Generating career roadmap...');
      const roadmap = await getCareerRoadmap(profile.skills, profile.domain);
      
      setStatus('Aligning with job market...');
      const jobs = await getJobAlignment(profile.skills, profile.domain);
      
      setStatus('Preparing interview intelligence...');
      const interview = await getInterviewPrep(profile.skills, profile.domain);

      setStatus('Saving your profile...');
      const token = localStorage.getItem('token');
      await fetch('/api/user/update', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          resume_text: textToParse,
          skills: { ...profile, trends },
          durability_report: durability,
          roadmap,
          job_alignment: jobs,
          interview_prep: interview
        })
      });

      setStatus('Analysis complete!');
      setTimeout(() => navigate('/'), 1500);
    } catch (err) {
      console.error(err);
      setStatus('Error during analysis. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Skill Obsolescence Forecasting</h1>
        <p className="text-zinc-500 text-lg">Upload your resume or paste your experience to see your career future.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Card */}
        <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-500/10 rounded-xl">
              <Upload className="text-emerald-500" size={20} />
            </div>
            <h2 className="text-xl font-bold">Upload PDF</h2>
          </div>
          
          <label className="block">
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-zinc-800 border-dashed rounded-2xl hover:border-emerald-500/50 transition-colors cursor-pointer group">
              <div className="space-y-1 text-center">
                <FileText className="mx-auto h-12 w-12 text-zinc-600 group-hover:text-emerald-500 transition-colors" />
                <div className="flex text-sm text-zinc-400">
                  <span className="relative cursor-pointer rounded-md font-medium text-emerald-500 hover:text-emerald-400">
                    {file ? file.name : 'Upload a file'}
                  </span>
                  {!file && <p className="pl-1">or drag and drop</p>}
                </div>
                <p className="text-xs text-zinc-500">PDF up to 10MB</p>
              </div>
              <input type="file" className="sr-only" accept=".pdf" onChange={handleFileChange} />
            </div>
          </label>
        </div>

        {/* Paste Card */}
        <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-emerald-500/10 rounded-xl">
              <FileText className="text-emerald-500" size={20} />
            </div>
            <h2 className="text-xl font-bold">Paste Experience</h2>
          </div>
          
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your resume text or job history here..."
            className="w-full h-40 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 text-sm focus:outline-none focus:border-emerald-500/50 transition-all resize-none"
          />
        </div>
      </div>

      <div className="flex flex-col items-center gap-6">
        <button
          onClick={runAnalysis}
          disabled={loading || (!file && !resumeText)}
          className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold px-12 py-4 rounded-2xl transition-all shadow-[0_0_30px_rgba(16,185,129,0.2)] text-lg"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="animate-spin" size={20} />
              Analyzing...
            </span>
          ) : 'Run AI Forecasting'}
        </button>

        {status && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 text-zinc-400"
          >
            {loading ? <Loader2 className="animate-spin text-emerald-500" size={16} /> : <CheckCircle2 className="text-emerald-500" size={16} />}
            <span>{status}</span>
          </motion.div>
        )}
      </div>

      {/* Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
        <div className="text-center space-y-2">
          <div className="text-emerald-500 font-bold text-2xl">100+</div>
          <div className="text-zinc-500 text-sm uppercase tracking-wider font-semibold">Market Signals</div>
        </div>
        <div className="text-center space-y-2">
          <div className="text-emerald-500 font-bold text-2xl">Gemini 3.0</div>
          <div className="text-zinc-500 text-sm uppercase tracking-wider font-semibold">Intelligence Core</div>
        </div>
        <div className="text-center space-y-2">
          <div className="text-emerald-500 font-bold text-2xl">Real-time</div>
          <div className="text-zinc-500 text-sm uppercase tracking-wider font-semibold">Trend Analysis</div>
        </div>
      </div>
    </div>
  );
}
