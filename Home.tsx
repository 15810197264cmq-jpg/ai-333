import { useState } from "react";
import { motion } from "motion/react";
import { Search, MapPin, Globe, Compass, ArrowRight } from "lucide-react";
import { cn } from "../lib/utils";

interface HomeProps {
  onGenerate: (destination: string) => void;
}

const HOT_DOMESTIC = ["北京", "上海", "西安", "成都", "杭州", "三亚"];
const HOT_INTERNATIONAL = ["东京", "巴黎", "伦敦", "纽约", "曼谷", "新加坡"];

export default function Home({ onGenerate }: HomeProps) {
  const [input, setInput] = useState("");

  return (
    <div className="min-h-screen bg-[#FFF9F5] pb-20">
      {/* Hero Section */}
      <div className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 vibrant-gradient opacity-90" />
        <div 
          className="absolute inset-0 opacity-20" 
          style={{ 
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '32px 32px' 
          }} 
        />
        
        <div className="relative z-10 text-center px-4 max-w-3xl w-full">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-4 inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-bold tracking-wider uppercase"
          >
            ✨ 你的 AI 旅行搭子
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-none"
          >
            出发吧！<br/>去探索未知的精彩
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative max-w-xl mx-auto"
          >
            <div className="absolute -inset-1 bg-white/30 rounded-[2.5rem] blur-xl" />
            <div className="relative flex items-center bg-white rounded-[2rem] p-2 shadow-2xl">
              <div className="pl-6 pr-4">
                <Search className="text-brand-primary w-6 h-6" />
              </div>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="你想去哪里？(例如：成都)"
                className="flex-1 h-14 bg-transparent focus:outline-none text-lg font-medium placeholder:text-slate-300"
                onKeyDown={(e) => e.key === 'Enter' && onGenerate(input)}
              />
              <button
                onClick={() => onGenerate(input)}
                className="h-14 px-8 bg-brand-primary text-white rounded-[1.5rem] font-bold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 vibrant-shadow"
              >
                生成攻略
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Domestic */}
          <motion.section
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-10 rounded-[3rem] shadow-xl border-4 border-brand-secondary/20"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-brand-secondary/20 rounded-3xl">
                <MapPin className="w-8 h-8 text-brand-primary" />
              </div>
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">国内热门</h2>
                <p className="text-slate-400 text-sm font-medium">大好河山，等你来探</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {HOT_DOMESTIC.map((city, i) => (
                <button
                  key={city}
                  onClick={() => onGenerate(city)}
                  className={cn(
                    "py-4 px-4 rounded-2xl font-bold transition-all border-2",
                    i % 2 === 0 
                      ? "bg-brand-secondary/10 border-brand-secondary/20 text-brand-primary hover:bg-brand-secondary hover:text-white"
                      : "bg-brand-soft/10 border-brand-soft/20 text-brand-soft hover:bg-brand-soft hover:text-white"
                  )}
                >
                  {city}
                </button>
              ))}
            </div>
          </motion.section>

          {/* International */}
          <motion.section
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-10 rounded-[3rem] shadow-xl border-4 border-brand-accent/20"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-4 bg-brand-accent/20 rounded-3xl">
                <Globe className="w-8 h-8 text-brand-accent" />
              </div>
              <div>
                <h2 className="text-3xl font-black text-slate-900 tracking-tight">国际热门</h2>
                <p className="text-slate-400 text-sm font-medium">环球旅行，即刻启程</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {HOT_INTERNATIONAL.map((city, i) => (
                <button
                  key={city}
                  onClick={() => onGenerate(city)}
                  className={cn(
                    "py-4 px-4 rounded-2xl font-bold transition-all border-2",
                    i % 2 === 0 
                      ? "bg-brand-accent/10 border-brand-accent/20 text-brand-accent hover:bg-brand-accent hover:text-white"
                      : "bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-900 hover:text-white hover:border-slate-900"
                  )}
                >
                  {city}
                </button>
              ))}
            </div>
          </motion.section>
        </div>

        {/* Inspiration */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 p-10 bg-slate-900 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/20 blur-[100px] -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-accent/20 blur-[100px] -ml-32 -mb-32" />
          
          <div className="flex items-center gap-6 relative z-10">
            <div className="p-5 bg-white/10 rounded-[2rem] backdrop-blur-xl border border-white/10">
              <Compass className="w-10 h-10 text-brand-secondary" />
            </div>
            <div>
              <h3 className="text-3xl font-black tracking-tight">还没想好去哪？</h3>
              <p className="text-slate-400 font-medium mt-1">让 AI 给你一个充满惊喜的建议</p>
            </div>
          </div>
          <button 
            onClick={() => onGenerate("随机推荐")}
            className="px-10 py-5 bg-brand-secondary text-slate-900 rounded-[1.5rem] font-black hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-brand-secondary/20 relative z-10"
          >
            试试手气 🎲
          </button>
        </motion.div>
      </div>
    </div>
  );
}
