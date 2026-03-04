import React, { useState } from 'react';
import { Sparkles, Send, Loader2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function SmartSuggest() {
  const [prompt, setPrompt] = useState('');
  const [suggestion, setSuggestion] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setSuggestion(null);
    try {
      const res = await fetch('/api/smart-suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      setSuggestion(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 text-white shadow-2xl shadow-blue-200 overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Sparkles className="w-32 h-32" />
      </div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black">Smart Suggest</h2>
        </div>
        
        <p className="text-blue-100 mb-8 max-w-xl">
          Not sure what to buy? Ask our AI assistant for a personalized recommendation based on your needs.
        </p>

        <form onSubmit={handleSubmit} className="relative mb-8">
          <input 
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. Best phone for photography under $1000?"
            className="w-full bg-white/10 border border-white/20 rounded-2xl py-4 pl-6 pr-16 text-white placeholder-white/50 focus:outline-none focus:bg-white/20 transition-all"
          />
          <button 
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 px-4 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </form>

        <AnimatePresence>
          {suggestion && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-blue-200 block mb-2">AI Recommendation</span>
                  <h3 className="text-xl font-bold mb-2">{suggestion.product_title}</h3>
                  <p className="text-blue-100 text-sm leading-relaxed mb-4">{suggestion.message}</p>
                  <div className="bg-white/10 p-4 rounded-xl text-xs italic text-blue-50 border border-white/5">
                    "{suggestion.reasoning}"
                  </div>
                </div>
                <Link 
                  to={`/product/${suggestion.product_id}`}
                  className="flex-shrink-0 bg-white text-blue-600 p-3 rounded-xl hover:scale-110 transition-transform shadow-lg"
                >
                  <ArrowRight className="w-6 h-6" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
