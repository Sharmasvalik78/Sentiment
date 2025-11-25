import React, { useState, useCallback } from 'react';
import { Activity, Heart, RefreshCw, Sparkles, Brain, Quote, Zap } from 'lucide-react';
import { analyzeEmotion } from './services/geminiService';
import { AnalysisResult, AnalysisStatus } from './types';
import EmotionRadar from './components/EmotionRadar';
import SentimentGauge from './components/SentimentGauge';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!inputText.trim()) return;

    setStatus(AnalysisStatus.ANALYZING);
    setErrorMsg(null);
    setResult(null); // Clear previous result for better transition

    try {
      const data = await analyzeEmotion(inputText);
      setResult(data);
      setStatus(AnalysisStatus.SUCCESS);
    } catch (err) {
      setErrorMsg("Failed to analyze text. Please try again.");
      setStatus(AnalysisStatus.ERROR);
    }
  }, [inputText]);

  // Pre-filled examples for quick testing
  const setExample = (text: string) => {
    setInputText(text);
  };

  const getPrimaryEmotionColor = (emotion: string) => {
    const map: Record<string, string> = {
      joy: 'text-yellow-400',
      sadness: 'text-blue-400',
      anger: 'text-red-500',
      fear: 'text-purple-400',
      surprise: 'text-pink-400',
      disgust: 'text-green-500',
      neutral: 'text-slate-400'
    };
    return map[emotion.toLowerCase()] || 'text-brand-400';
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-brand-500 selection:text-white pb-12">
      
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.location.reload()}>
            <div className="bg-slate-800 p-2 rounded-lg group-hover:bg-slate-700 transition-colors">
              <Heart className="w-6 h-6 text-brand-500 fill-brand-500/20 animate-pulse-slow" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              HeartBeat AI
            </span>
          </div>
          <div className="text-xs font-medium text-slate-500 uppercase tracking-widest hidden sm:block">
            Gemini 2.5 Flash Powered
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8 gap-8 grid grid-cols-1 lg:grid-cols-12">
        
        {/* Left Column: Input */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-white">
              Detect Emotions <br />
              <span className="text-slate-500">in Real-time</span>
            </h1>
            <p className="text-slate-400">
              Paste any text, message, or email to uncover its hidden emotional pulse using advanced AI.
            </p>
          </div>

          <div className="bg-slate-800/50 p-1 rounded-2xl border border-slate-700 shadow-xl focus-within:ring-2 focus-within:ring-brand-500/50 transition-all">
            <textarea
              className="w-full h-64 bg-slate-900/50 text-slate-200 p-4 rounded-xl resize-none focus:outline-none placeholder:text-slate-600 leading-relaxed"
              placeholder="How are you feeling? Or paste a text here to analyze..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={status === AnalysisStatus.ANALYZING}
            />
            <div className="px-2 pb-2 flex justify-between items-center mt-2">
               <div className="text-xs text-slate-500 px-2">
                {inputText.length} chars
               </div>
               <button
                onClick={handleAnalyze}
                disabled={!inputText.trim() || status === AnalysisStatus.ANALYZING}
                className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-lg font-semibold transition-all shadow-lg hover:shadow-brand-500/20 active:scale-95"
              >
                {status === AnalysisStatus.ANALYZING ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Activity className="w-4 h-4" />
                    Analyze Heartbeat
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Quick Examples */}
          <div className="space-y-3">
             <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Try an example</p>
             <div className="flex flex-wrap gap-2">
               <button 
                onClick={() => setExample("I can't believe I finally got the promotion! I've worked so hard for this, it feels like a dream come true.")}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-full border border-slate-700 transition-colors"
               >
                 Joyful News
               </button>
               <button 
                onClick={() => setExample("Why does this always happen to me? It's just not fair. I followed every instruction and it still failed.")}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-full border border-slate-700 transition-colors"
               >
                 Frustrated Rant
               </button>
               <button 
                onClick={() => setExample("The movie was okay, I guess. The visuals were nice but the plot was a bit slow. Not sure if I'd watch it again.")}
                className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-full border border-slate-700 transition-colors"
               >
                 Mixed Review
               </button>
             </div>
          </div>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-7 space-y-6">
          {status === AnalysisStatus.ERROR && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-200 p-4 rounded-xl flex items-center gap-3">
               <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
               {errorMsg}
            </div>
          )}

          {status === AnalysisStatus.IDLE && (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-600 border-2 border-dashed border-slate-800 rounded-2xl bg-slate-800/20">
              <Brain className="w-16 h-16 mb-4 opacity-50" />
              <p className="text-lg font-medium">Ready to analyze</p>
              <p className="text-sm">Input text to visualize emotions</p>
            </div>
          )}

          {status === AnalysisStatus.ANALYZING && (
             <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-slate-400 bg-slate-800/20 rounded-2xl">
               <div className="relative w-24 h-24 mb-6">
                 <div className="absolute inset-0 border-4 border-slate-700 rounded-full"></div>
                 <div className="absolute inset-0 border-t-4 border-brand-500 rounded-full animate-spin"></div>
                 <Heart className="absolute inset-0 m-auto w-8 h-8 text-brand-500 animate-pulse" />
               </div>
               <p className="animate-pulse font-medium text-lg">Processing Neural Signals...</p>
             </div>
          )}

          {result && status === AnalysisStatus.SUCCESS && (
            <div className="space-y-6 animate-fade-in">
              {/* Primary Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Primary Emotion */}
                <div className="col-span-2 bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Sparkles className="w-24 h-24" />
                  </div>
                  <div className="flex flex-col h-full justify-between relative z-10">
                    <div>
                      <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">Dominant Emotion</h3>
                      <div className={`text-4xl font-bold capitalize ${getPrimaryEmotionColor(result.primaryEmotion)}`}>
                        {result.primaryEmotion}
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="text-slate-300 leading-relaxed text-sm border-l-2 border-slate-600 pl-3 italic">
                        "{result.summary}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Intensity Score */}
                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg flex flex-col items-center justify-center relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 z-0"></div>
                   <div className="relative z-10 text-center">
                     <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Intensity</h3>
                     <div className="text-5xl font-bold text-white mb-1">{result.intensity}</div>
                     <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                       <div 
                        className="bg-brand-500 h-full rounded-full transition-all duration-1000" 
                        style={{ width: `${result.intensity}%` }}
                      ></div>
                     </div>
                   </div>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Radar Chart */}
                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg">
                  <div className="flex items-center gap-2 mb-4">
                    <Activity className="w-5 h-5 text-brand-500" />
                    <h3 className="text-slate-200 font-semibold">Emotion Fingerprint</h3>
                  </div>
                  <EmotionRadar emotions={result.emotions} />
                </div>

                {/* Sentiment & Phrases */}
                <div className="flex flex-col gap-6">
                  {/* Sentiment */}
                  <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg">
                    <div className="flex items-center gap-2 mb-6">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      <h3 className="text-slate-200 font-semibold">Sentiment Polarity</h3>
                    </div>
                    <SentimentGauge score={result.sentimentScore} />
                  </div>

                  {/* Key Phrases */}
                  <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg flex-1">
                    <div className="flex items-center gap-2 mb-4">
                      <Quote className="w-5 h-5 text-blue-400" />
                      <h3 className="text-slate-200 font-semibold">Key Signals</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.keyPhrases.map((phrase, idx) => (
                        <span 
                          key={idx} 
                          className="px-3 py-1.5 bg-slate-900/50 border border-slate-700 text-slate-300 rounded-lg text-sm"
                        >
                          {phrase}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
