import { useState } from "react";
import Home from "./components/Home";
import Guide from "./components/Guide";
import { AnimatePresence, motion } from "motion/react";

type Page = "home" | "guide";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [destination, setDestination] = useState("");

  const handleGenerate = (dest: string) => {
    setDestination(dest);
    setPage("guide");
  };

  const handleBack = () => {
    setPage("home");
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-blue-100 selection:text-blue-700">
      <AnimatePresence mode="wait">
        {page === "home" ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Home onGenerate={handleGenerate} />
          </motion.div>
        ) : (
          <motion.div
            key="guide"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Guide destination={destination} onBack={handleBack} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
