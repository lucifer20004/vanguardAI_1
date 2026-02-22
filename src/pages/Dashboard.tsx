import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, 
  TrendingDown, 
  ShieldCheck, 
  AlertTriangle, 
  Clock,
  ChevronRight,
  FileText,
  Upload
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { User, SkillDurability, SunriseSunset } from '../types';

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      try {
        const res = await fetch('/api/user/profile', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
          const data = await res.json();
          setUser(data);
        } else {
          navigate('/login');
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  if (loading) return <div className="flex items-center justify-center h-full">Loading...</div>;

  const skills: SkillDurability[] = user?.durability_report ? JSON.parse(user.durability_report) : [];
  const trends: SunriseSunset = user?.skills ? JSON.parse(user.skills).trends : { sunset: [], sunrise: [] };

  const chartData = skills.map(s => ({
    name: s.skill,
    score: s.durabilityScore,
    color: s.durabilityScore > 75 ? '#10b981' : s.durabilityScore > 50 ? '#f59e0b' : '#ef4444'
  }));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user?.name}</h1>
          <p className="text-zinc-500 mt-1">Here's your career durability overview.</p>
        </div>
        {!user?.resume_text && (
          <button 
            onClick={() => navigate('/analysis')}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-black font-semibold px-6 py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
          >
            <Upload size={18} />
            Upload Resume
          </button>
        )}
      </div>

      {!user?.resume_text ? (
        <div className="bg-zinc-900/50 border border-white/5 rounded-3xl p-12 text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto">
            <FileText className="text-emerald-500" size={40} />
          </div>
          <div className="max-w-md mx-auto">
            <h2 className="text-2xl font-bold">No Analysis Found</h2>
            <p className="text-zinc-500 mt-2">Upload your resume to generate your skill durability report and career roadmap.</p>
          </div>
          <button 
            onClick={() => navigate('/analysis')}
            className="bg-emerald-500 hover:bg-emerald-600 text-black font-semibold px-8 py-3 rounded-xl transition-all"
          >
            Get Started
          </button>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 bg-emerald-500/10 rounded-2xl">
                  <ShieldCheck className="text-emerald-500" size={24} />
                </div>
                <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-lg">SAFE</span>
              </div>
              <div>
                <p className="text-zinc-500 text-sm">High Durability Skills</p>
                <p className="text-3xl font-bold">{skills.filter(s => s.durabilityScore > 75).length}</p>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 bg-amber-500/10 rounded-2xl">
                  <AlertTriangle className="text-amber-500" size={24} />
                </div>
                <span className="text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-1 rounded-lg">RISK</span>
              </div>
              <div>
                <p className="text-zinc-500 text-sm">Moderate Risk Skills</p>
                <p className="text-3xl font-bold">{skills.filter(s => s.durabilityScore <= 75 && s.durabilityScore > 50).length}</p>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="p-3 bg-red-500/10 rounded-2xl">
                  <Clock className="text-red-500" size={24} />
                </div>
                <span className="text-xs font-bold text-red-500 bg-red-500/10 px-2 py-1 rounded-lg">CRITICAL</span>
              </div>
              <div>
                <p className="text-zinc-500 text-sm">High Obsolescence Risk</p>
                <p className="text-3xl font-bold">{skills.filter(s => s.durabilityScore <= 50).length}</p>
              </div>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Chart */}
            <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl space-y-6">
              <h3 className="text-xl font-bold">Skill Durability Scores</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#18181b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Sunrise/Sunset */}
            <div className="space-y-6">
              <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="text-emerald-500" size={20} />
                  <h3 className="text-xl font-bold">Sunrise Skills (Emerging)</h3>
                </div>
                <div className="space-y-4">
                  {skills.slice(0, 3).map((s, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                      <span className="font-medium">{s.skill}</span>
                      <span className="text-emerald-400 text-sm font-bold">+{s.demandScore}% Demand</span>
                    </div>
                  ))}
                  <button onClick={() => navigate('/analysis')} className="w-full text-center text-sm text-zinc-500 hover:text-white transition-colors flex items-center justify-center gap-1">
                    View full analysis <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingDown className="text-red-500" size={20} />
                  <h3 className="text-xl font-bold">Sunset Skills (Declining)</h3>
                </div>
                <div className="space-y-4">
                  {skills.filter(s => s.durabilityScore < 60).slice(0, 2).map((s, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                      <span className="font-medium">{s.skill}</span>
                      <span className="text-red-400 text-sm font-bold">{s.automationRisk}% Auto Risk</span>
                    </div>
                  ))}
                  {skills.filter(s => s.durabilityScore < 60).length === 0 && (
                    <p className="text-zinc-500 text-sm italic">No high-risk skills detected.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
