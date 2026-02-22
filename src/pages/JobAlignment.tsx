import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Briefcase, 
  CheckCircle2, 
  ArrowUpRight,
  AlertCircle,
  PlusCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { User, JobAlignment } from '../types';

export default function JobAlignmentPage() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetch('/api/user/profile', {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => res.json()).then(setUser);
  }, [navigate]);

  const jobs: JobAlignment[] = user?.job_alignment ? JSON.parse(user.job_alignment) : [];

  if (jobs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
        <h2 className="text-2xl font-bold">No Job Alignment Data</h2>
        <p className="text-zinc-500">Complete your skill analysis to see job market matches.</p>
        <button onClick={() => navigate('/analysis')} className="bg-emerald-500 text-black px-6 py-2 rounded-xl font-bold">Go to Analysis</button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Job Alignment Engine</h1>
        <p className="text-zinc-500 text-lg">AI-powered matching between your skills and current market roles.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map((job, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl space-y-6 flex flex-col"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="text-2xl font-bold">{job.role}</h3>
                <div className="flex items-center gap-2 text-zinc-500">
                  <Briefcase size={16} />
                  <span className="text-sm">Market Match</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-3xl font-bold text-emerald-400">{job.matchPercentage}%</span>
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Match Score</span>
              </div>
            </div>

            <div className="space-y-4 flex-1">
              <div>
                <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <AlertCircle size={14} className="text-amber-500" />
                  Missing Skills
                </p>
                <div className="flex flex-wrap gap-2">
                  {job.missingSkills.map((skill, j) => (
                    <span key={j} className="text-xs bg-amber-500/10 text-amber-500 px-3 py-1.5 rounded-lg border border-amber-500/20">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <PlusCircle size={14} className="text-emerald-500" />
                  Suggested Upgrades
                </p>
                <ul className="space-y-2">
                  {job.suggestedUpgrades.map((upgrade, j) => (
                    <li key={j} className="text-sm text-zinc-400 flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      {upgrade}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button className="w-full bg-white/5 hover:bg-white/10 border border-white/10 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 group">
              View Learning Path
              <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
