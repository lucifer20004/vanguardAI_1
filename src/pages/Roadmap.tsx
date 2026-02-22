import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Loader2 } from "lucide-react";

type RoadmapData = {
  day30: string;
  day60: string;
  day90: string;
};

export default function Roadmap() {
  const [roadmap, setRoadmap] = useState<RoadmapData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("/api/user/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        if (data.roadmap) {
          setRoadmap(
            typeof data.roadmap === "string"
              ? JSON.parse(data.roadmap)
              : data.roadmap
          );
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    fetchRoadmap();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <Loader2 className="animate-spin text-emerald-500" />
      </div>
    );
  }

  if (!roadmap) {
    return (
      <div className="text-center text-zinc-500 mt-20">
        No roadmap yet. Run analysis first.
      </div>
    );
  }

  const Card = ({ title, content }: { title: string; content: string }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl space-y-4"
    >
      <h2 className="text-xl font-bold text-emerald-500">{title}</h2>
      <p className="text-zinc-300 leading-relaxed">{content}</p>
    </motion.div>
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-4xl font-bold">Career Roadmap</h1>
        <p className="text-zinc-500">
          Your 30-60-90 day evolution strategy.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card title="30 Days — Stabilize" content={roadmap.day30} />
        <Card title="60 Days — Expand" content={roadmap.day60} />
        <Card title="90 Days — Pivot" content={roadmap.day90} />
      </div>
    </div>
  );
}