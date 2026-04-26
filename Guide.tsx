import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Sparkles, 
  Loader2, 
  Info, 
  X, 
  ChevronRight,
  Hotel,
  Clock,
  Sun,
  Compass
} from "lucide-react";
import { Spot, AIPlanningResult } from "../types";
import { getDestinationSpots, generateTravelPlan } from "../services/geminiService";
import Map from "./Map";
import { cn } from "../lib/utils";

interface GuideProps {
  destination: string;
  onBack: () => void;
}

export default function Guide({ destination, onBack }: GuideProps) {
  const [spots, setSpots] = useState<Spot[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpots, setSelectedSpots] = useState<string[]>([]);
  const [days, setDays] = useState(3);
  const [nights, setNights] = useState(2);
  const [planning, setPlanning] = useState(false);
  const [planResult, setPlanResult] = useState<AIPlanningResult | null>(null);
  const [activeSpot, setActiveSpot] = useState<Spot | null>(null);

  useEffect(() => {
    async function loadSpots() {
      setLoading(true);
      try {
        const data = await getDestinationSpots(destination || "北京");
        setSpots(data.map((s: any, i: number) => ({ ...s, id: String(i) })));
      } catch (error) {
        console.error("Failed to load spots:", error);
      } finally {
        setLoading(false);
      }
    }
    loadSpots();
  }, [destination]);

  const handleGeneratePlan = async () => {
    if (selectedSpots.length === 0) {
      alert("请先在地图上选择你想去的景点");
      return;
    }
    setPlanning(true);
    try {
      const result = await generateTravelPlan(destination || "北京", selectedSpots, days, nights);
      setPlanResult(result);
    } catch (error) {
      console.error("Failed to generate plan:", error);
    } finally {
      setPlanning(false);
    }
  };

  const toggleSpot = (name: string) => {
    setSelectedSpots(prev => 
      prev.includes(name) ? prev.filter(s => s !== name) : [...prev, name]
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFF9F5]">
        <div className="relative">
          <div className="w-20 h-20 border-8 border-brand-secondary/20 border-t-brand-primary rounded-full animate-spin" />
          <Compass className="absolute inset-0 m-auto w-8 h-8 text-brand-primary animate-pulse" />
        </div>
        <p className="mt-6 text-slate-900 font-black text-xl tracking-tight">正在为您搜寻 {destination || "北京"} 的精彩...</p>
      </div>
    );
  }

  const center: [number, number] = spots.length > 0 ? [spots[0].lat, spots[0].lng] : [39.9042, 116.4074];

  return (
    <div className="min-h-screen bg-[#FFF9F5] pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100 px-6 py-5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button 
            onClick={onBack} 
            className="p-3 bg-slate-100 hover:bg-brand-primary hover:text-white rounded-2xl transition-all active:scale-90"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="text-center">
            <h1 className="text-2xl font-black text-slate-900 tracking-tighter">{destination || "北京"}</h1>
            <p className="text-xs font-bold text-brand-primary uppercase tracking-widest">Travel Guide</p>
          </div>
          <div className="w-12" /> {/* Spacer */}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        {/* Map Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-brand-accent/10 rounded-2xl">
                <MapPin className="w-6 h-6 text-brand-accent" />
              </div>
              <h2 className="text-2xl font-black tracking-tight">景点地图</h2>
            </div>
            <span className="px-4 py-1.5 bg-slate-100 rounded-full text-xs font-bold text-slate-500">
              点击标记查看详情
            </span>
          </div>
          <div className="p-2 bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border-4 border-white">
            <Map 
              center={center} 
              spots={spots} 
              onSpotClick={setActiveSpot}
              selectedSpots={selectedSpots}
              onToggleSpot={toggleSpot}
            />
          </div>
        </section>

        {/* Planning Controls */}
        <section className="bg-white p-10 rounded-[3rem] shadow-2xl shadow-slate-200/50 border-4 border-brand-secondary/10 space-y-10">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-brand-secondary/20 rounded-3xl">
              <Sparkles className="w-8 h-8 text-brand-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight">AI 智能行程规划</h2>
              <p className="text-slate-400 text-sm font-medium">根据你的喜好，定制完美旅程</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Calendar className="w-4 h-4 text-brand-primary" /> 游玩时长
              </label>
              <div className="flex items-center bg-slate-50 rounded-2xl p-2 border-2 border-slate-100 max-w-[240px]">
                <button 
                  onClick={() => {
                    const newDays = Math.max(1, days - 1);
                    setDays(newDays);
                    setNights(Math.max(0, newDays - 1));
                  }}
                  className="w-12 h-12 flex items-center justify-center bg-white hover:bg-brand-primary hover:text-white rounded-xl transition-all shadow-sm font-black text-xl"
                >
                  -
                </button>
                <div className="flex-1 text-center">
                  <span className="block font-black text-xl leading-none">{days} 天</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{nights} 晚</span>
                </div>
                <button 
                  onClick={() => {
                    const newDays = days + 1;
                    setDays(newDays);
                    setNights(newDays - 1);
                  }}
                  className="w-12 h-12 flex items-center justify-center bg-white hover:bg-brand-primary hover:text-white rounded-xl transition-all shadow-sm font-black text-xl"
                >
                  +
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-black text-slate-900 uppercase tracking-wider">已选景点 ({selectedSpots.length})</label>
              <div className="flex flex-wrap gap-2">
                {selectedSpots.length === 0 ? (
                  <div className="w-full p-6 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 text-center">
                    <p className="text-sm text-slate-400 font-bold italic">请在地图上点击标记选择景点</p>
                  </div>
                ) : (
                  selectedSpots.map(name => (
                    <span key={name} className="px-4 py-2 bg-brand-primary text-white text-xs font-black rounded-xl flex items-center gap-2 shadow-lg shadow-brand-primary/20">
                      {name}
                      <button onClick={() => toggleSpot(name)} className="hover:scale-125 transition-transform">
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>

          <button
            onClick={handleGeneratePlan}
            disabled={planning || selectedSpots.length === 0}
            className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-black text-xl shadow-2xl hover:bg-brand-primary transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-30"
          >
            {planning ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin" />
                AI 正在努力规划中...
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6 text-brand-secondary" />
                生成 AI 智能行程
              </>
            )}
          </button>
        </section>

        {/* Plan Results */}
        <AnimatePresence>
          {planResult && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Seasonal Advice */}
              <div className="bg-brand-secondary p-10 rounded-[3rem] shadow-2xl shadow-brand-secondary/20 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/20 rounded-full -mr-20 -mt-20 blur-2xl" />
                <div className="flex items-center gap-4 mb-6 relative z-10">
                  <div className="p-4 bg-white rounded-3xl">
                    <Sun className="w-8 h-8 text-brand-primary" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">当季游玩建议</h3>
                </div>
                <p className="text-slate-800 text-lg font-bold leading-relaxed relative z-10">{planResult.seasonalAdvice}</p>
              </div>

              {/* Itinerary */}
              <div className="space-y-10">
                <h3 className="text-3xl font-black flex items-center gap-4 tracking-tight">
                  <div className="p-3 bg-brand-accent rounded-2xl">
                    <Clock className="w-8 h-8 text-white" />
                  </div>
                  行程安排
                </h3>
                <div className="space-y-12">
                  {planResult.itinerary.map((day) => (
                    <div key={day.day} className="relative pl-12 border-l-4 border-brand-accent/20 space-y-6">
                      <div className="absolute -left-[14px] top-0 w-6 h-6 rounded-full bg-brand-accent border-4 border-white shadow-xl" />
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <h4 className="text-3xl font-black text-slate-900 tracking-tighter">第 {day.day} 天</h4>
                        <div className="flex items-center gap-3 px-6 py-3 bg-white rounded-2xl border-2 border-brand-accent/10 shadow-xl shadow-brand-accent/5">
                          <Hotel className="w-6 h-6 text-brand-accent" />
                          <span className="text-sm font-black text-slate-700">推荐住宿: {day.accommodation.name}</span>
                        </div>
                      </div>
                      
                      <div className="grid gap-6">
                        {day.activities.map((act, idx) => (
                          <motion.div 
                            key={idx} 
                            whileHover={{ scale: 1.02 }}
                            className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border-2 border-slate-50 flex flex-col md:flex-row gap-6"
                          >
                            <div className="px-5 py-2 bg-brand-accent/10 text-brand-accent font-black text-lg rounded-2xl self-start whitespace-nowrap">
                              {act.time}
                            </div>
                            <div>
                              <div className="text-2xl font-black text-slate-900 tracking-tight">{act.spotName}</div>
                              <p className="text-slate-500 font-medium mt-2 leading-relaxed">{act.description}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                      
                      <div className="bg-brand-accent/5 p-6 rounded-[2rem] text-sm text-brand-accent font-bold flex items-start gap-3 border-2 border-brand-accent/10">
                        <Info className="w-6 h-6 shrink-0" />
                        <div>
                          <span className="font-black uppercase tracking-wider block mb-1">住宿理由</span>
                          {day.accommodation.reason}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Spot Detail Modal */}
      <AnimatePresence>
        {activeSpot && (
          <div className="fixed inset-0 z-[9999] flex items-start justify-center px-4 pt-10 sm:pt-20 overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveSpot(null)}
              className="fixed inset-0 bg-slate-900/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: -40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -40 }}
              className="relative bg-white w-full max-w-xl rounded-[3rem] overflow-hidden shadow-2xl mb-10"
            >
              <div className="h-64 relative">
                <img 
                  src={`https://picsum.photos/seed/${activeSpot.name}/800/600`} 
                  alt={activeSpot.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <button 
                  onClick={() => setActiveSpot(null)}
                  className="absolute top-6 right-6 p-3 bg-white/20 hover:bg-white/40 text-white rounded-2xl backdrop-blur-xl transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="absolute bottom-6 left-8">
                  <h2 className="text-4xl font-black text-white tracking-tighter">{activeSpot.name}</h2>
                </div>
              </div>
              <div className="p-10 space-y-8">
                <div className="p-5 bg-brand-primary/5 rounded-2xl border-2 border-brand-primary/10">
                  <p className="text-brand-primary font-black text-lg leading-tight">{activeSpot.description}</p>
                </div>
                <div className="space-y-4">
                  <h3 className="text-xl font-black text-slate-900 flex items-center gap-3">
                    <div className="p-2 bg-brand-secondary rounded-xl">
                      <Sparkles className="w-5 h-5 text-brand-primary" />
                    </div>
                    游玩攻略
                  </h3>
                  <p className="text-slate-600 font-medium leading-relaxed whitespace-pre-wrap text-lg">
                    {activeSpot.guide}
                  </p>
                </div>
                <button
                  onClick={() => {
                    toggleSpot(activeSpot.name);
                    setActiveSpot(null);
                  }}
                  className={cn(
                    "w-full py-6 rounded-[1.5rem] font-black text-xl transition-all shadow-2xl",
                    selectedSpots.includes(activeSpot.name)
                      ? "bg-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-600"
                      : "bg-brand-primary text-white hover:bg-brand-primary/90 shadow-brand-primary/30"
                  )}
                >
                  {selectedSpots.includes(activeSpot.name) ? "从行程中移除 🗑️" : "加入我的行程 🎒"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
