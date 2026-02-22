import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BrainCircuit, 
  HelpCircle, 
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Lightbulb
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User, InterviewPrep } from '../types';

const QuestionCard = ({ question, index, type }: { question: string, index: number, type: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
      >
        <div className="flex gap-4">
          <span className="text-zinc-600 font-mono mt-1">0{index + 1}</span>
          <p className="font-medium pr-4">{question}</p>
        </div>
        {isOpen ? <ChevronUp size={20} className="text-zinc-500" /> : <ChevronDown size={20} className="text-zinc-500" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 border-t border-white/5 bg-emerald-500/5">
              <div className="flex gap-2 text-emerald-400 mb-2">
                <Lightbulb size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">AI Strategy Tip</span>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">
                For this {type} question, focus on demonstrating your adaptability and understanding of current market trends. 
                Mention specific tools or methodologies that show you are future-proofing your expertise.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function InterviewPrepPage() {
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

  const prep: InterviewPrep | null = user?.interview_prep ? JSON.parse(user.interview_prep) : null;

  if (!prep) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
        <h2 className="text-2xl font-bold">No Interview Data</h2>
        <p className="text-zinc-500">Complete your skill analysis to see personalized interview prep.</p>
        <button onClick={() => navigate('/analysis')} className="bg-emerald-500 text-black px-6 py-2 rounded-xl font-bold">Go to Analysis</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">AI Interview Intelligence</h1>
        <p className="text-zinc-500 text-lg">Personalized questions based on your skill durability and market gaps.</p>
      </div>

      <div className="space-y-12">
        {/* Technical */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-xl">
              <BrainCircuit className="text-blue-500" size={20} />
            </div>
            <h2 className="text-2xl font-bold">Technical Deep-Dive</h2>
          </div>
          <div className="space-y-4">
            {prep.technical.map((q, i) => <QuestionCard key={i} question={q} index={i} type="technical" />)}
          </div>
        </section>

        {/* Scenario */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 rounded-xl">
              <HelpCircle className="text-amber-500" size={20} />
            </div>
            <h2 className="text-2xl font-bold">Scenario-Based Challenges</h2>
          </div>
          <div className="space-y-4">
            {prep.scenario.map((q, i) => <QuestionCard key={i} question={q} index={i} type="scenario" />)}
          </div>
        </section>

        {/* Behavioral */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/10 rounded-xl">
              <MessageSquare className="text-purple-500" size={20} />
            </div>
            <h2 className="text-2xl font-bold">Behavioral & Cultural Fit</h2>
          </div>
          <div className="space-y-4">
            {prep.behavioral.map((q, i) => <QuestionCard key={i} question={q} index={i} type="behavioral" />)}
          </div>
        </section>

        {/* Weak Areas */}
        <section className="bg-emerald-500/5 border border-emerald-500/20 p-8 rounded-3xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 rounded-xl">
              <Lightbulb className="text-emerald-500" size={20} />
            </div>
            <h2 className="text-2xl font-bold">Strategic Weak Area Suggestions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {prep.weakAreaSuggestions.map((s, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-black/20 rounded-2xl border border-white/5">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <p className="text-sm text-zinc-300">{s}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
