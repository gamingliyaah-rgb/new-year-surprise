"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// This is your main controller
export default function NewYearJourney() {
  const [step, setStep] = useState(0); 

  return (
    <main className="min-h-screen bg-[#0f0b16] text-white flex items-center justify-center p-4 overflow-hidden font-sans">
      <AnimatePresence mode="wait">
        {step === 0 && <SwipeDistractions key="s1" onNext={() => setStep(1)} />}
        {step === 1 && <HeartHold key="s2" onNext={() => setStep(2)} />}
        {step === 2 && <GoldenTicket key="s3" onNext={() => setStep(3)} />}
        {step === 3 && <MomentsSlider key="s4" onNext={() => setStep(4)} />}
        {step === 4 && <OpeningLetter key="s5" />}   
      </AnimatePresence>
    </main>
  );
}
function SwipeDistractions({ onNext }: { onNext: () => void }) {
  // 1. Updated with 2 more cards
  const [cards, setCards] = useState(["Stress", "Bad Days", "Negativity", "Late Nights", "Distance"]);

  const removeCard = (text: string) => {
    setCards((prev) => prev.filter((c) => c !== text));
    if (cards.length === 1) setTimeout(onNext, 600);
  };

  return (
    <div className="text-center">
      {/* 2. Beautiful colorful title using Tailwind Gradients */}
      <h2 className="mb-8 text-2xl font-bold tracking-widest bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent animate-pulse">
        Move the distractions aside
      </h2>

      <div className="relative w-64 h-80 mx-auto">
        {cards.map((text, i) => (
          <motion.div
            key={text}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(e, info) => Math.abs(info.offset.x) > 100 && removeCard(text)}
            // Colorful individual card styling
            className="absolute inset-0 bg-white text-black rounded-3xl flex items-center justify-center shadow-2xl cursor-grab active:cursor-grabbing border-4 border-purple-200"
            style={{ zIndex: cards.length - i }}
            exit={{ x: 500, opacity: 0, rotate: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {/* 3. Colorful card text */}
            <span className="text-2xl font-extrabold bg-gradient-to-br from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {text}
            </span>
          </motion.div>
        ))}
        
        {/* The Gift Icon underneath */}
        <div className="absolute inset-0 flex items-center justify-center -z-10">
           <motion.span 
             initial={{ scale: 0.5, opacity: 0 }}
             animate={{ scale: 1.2, opacity: 1 }}
             className="text-6xl"
           >
             🎁
           </motion.span>
        </div>
      </div>
    </div>
  );
}
function HeartHold({ onNext }: { onNext: () => void }) {
  const [isHolding, setIsHolding] = useState(false);

  return (
    <div className="text-center relative">
      {/* 1. Glassmorphism Container */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/10 backdrop-blur-xl p-10 rounded-[3rem] border border-white/20 shadow-2xl relative z-10"
      >
        {/* 2. Beautiful Animated Title */}
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-pink-400 via-red-400 to-purple-400 bg-clip-text text-transparent">
          A little surprise for you
        </h2>
        <p className="text-white/60 mb-12 font-light">Before this year begins</p>

        {/* 3. The Interactive Heart & Progress Ring */}
        <div className="relative flex items-center justify-center h-40 w-40 mx-auto group">
          <svg className="absolute inset-0 transform -rotate-90 w-full h-full">
            <motion.circle
              cx="80" cy="80" r="70"
              stroke="white"
              strokeWidth="4"
              fill="transparent"
              className="opacity-10"
            />
            <motion.circle
              cx="80" cy="80" r="70"
              stroke="url(#heartGradient)"
              strokeWidth="6"
              strokeLinecap="round"
              fill="transparent"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isHolding ? 1 : 0 }}
              transition={{ duration: 2, ease: "linear" }}
              onAnimationComplete={() => isHolding && onNext()}
            />
            <defs>
              <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
          </svg>

          {/* Animated Heart Button */}
          <motion.button
            onPointerDown={() => setIsHolding(true)}
            onPointerUp={() => setIsHolding(false)}
            onPointerLeave={() => setIsHolding(false)}
            whileTap={{ scale: 0.8 }}
            className="text-6xl filter drop-shadow-[0_0_15px_rgba(236,72,153,0.5)] z-20"
          >
            ❤️
          </motion.button>
        </div>

        <p className="mt-12 text-xs uppercase tracking-[0.3em] text-white/40 animate-pulse">
          Tap and hold
        </p>
      </motion.div>

      {/* 4. Background Glow Decorations */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-pink-600/20 rounded-full blur-[100px] -z-10" />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-purple-600/20 rounded-full blur-[100px] -z-10" />
    </div>
  );
}
import confetti from "canvas-confetti"; //
import { useEffect } from "react";

function GoldenTicket({ onNext }: { onNext: () => void }) {
  // 1. Celebration Effect
  useEffect(() => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;
    const frame = () => {
      confetti({ particleCount: 2, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#FFD700', '#FFA500'] });
      confetti({ particleCount: 2, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#FFD700', '#FFA500'] });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, []);

  return (
    <motion.div 
      initial={{ scale: 0, rotate: -180 }}
      animate={{ 
        scale: 1, 
        rotate: 0,
        boxShadow: ["0 0 20px rgba(255,215,0,0.2)", "0 0 50px rgba(255,215,0,0.4)", "0 0 20px rgba(255,215,0,0.2)"]
      }}
      transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
      className="relative p-1 bg-[#1a1a2e] rounded-[2.5rem] border-2 border-yellow-500/50 overflow-hidden"
    >
      {/* 2. Shimmer Effect Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
          className="absolute top-0 left-0 w-1/2 h-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent -rotate-[35deg] -translate-y-1/4"
        />
      </div>

      <div className="w-80 h-48 bg-[#161625] rounded-[2.2rem] flex flex-col items-center justify-center border-2 border-dashed border-yellow-500/30 m-1 relative z-10">
        <div className="bg-yellow-500 p-2 rounded-lg mb-4 shadow-[0_0_15px_#fbbf24]">
           <span className="text-black font-bold">🎫</span>
        </div>
        <h1 className="text-3xl font-black tracking-[0.2em] text-yellow-500 mb-1">GOLDEN TICKET</h1>
        <p className="text-[10px] text-yellow-500/60 uppercase tracking-widest mb-4 italic">"Unlimited Love & Smiles"</p>
        
        {/* 3. The Claim Button */}
        <button 
          onClick={onNext}
          className="mt-2 text-yellow-500 font-bold tracking-[0.2em] text-[10px] border border-yellow-500/50 px-6 py-2 rounded-full hover:bg-yellow-500 hover:text-black transition-all duration-300"
        >
          CLAIM TICKET {">"}
        </button>
      </div>

      {/* Decorative Notches */}
      <div className="absolute left-[-10px] top-1/2 -translate-y-1/2 w-5 h-10 bg-[#0f0b16] rounded-full" />
      <div className="absolute right-[-10px] top-1/2 -translate-y-1/2 w-5 h-10 bg-[#0f0b16] rounded-full" />
    </motion.div>
  );
}
function MomentsSlider({ onNext }: { onNext: () => void }) {
  const images = [
    { src: "/m1.jpg", text: "When we laughed until it hurt..." },
    { src: "/m2.jpg", text: "And through all the photos, you're the most beautiful part." },
    { src: "/m3.jpg", text: "Simple moments, big love." },
    { src: "/m4.jpg", text: "Just us, being perfectly ourselves." }, // New photo 4
    { src: "/m5.jpg", text: "One of my favorite photo ever" }, // New photo 5
  ];
  
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    // Now it checks for index 4 (the 5th image) before finishing
    if (index === images.length - 1) onNext();
    else setIndex(index + 1);
  };

  return (
    <div className="text-center">
      <h2 className="text-xl mb-6 font-light tracking-widest text-white/80 animate-pulse">
        Some moments from this year
      </h2>
      
      <motion.div 
        onClick={handleNext}
        className="bg-white p-4 pb-12 rounded-sm shadow-2xl rotate-2 cursor-pointer max-w-[280px] mx-auto group border border-gray-100"
        whileTap={{ scale: 0.95 }}
      >
        <div className="relative h-60 w-full bg-gray-200 overflow-hidden rounded-xs border-b border-black/5">
           {/* This will automatically show your images m1 through m5 */}
           <img 
             src={images[index].src} 
             alt="memory" 
             className="w-full h-full object-cover"
           />
        </div>
        <p className="mt-4 text-black font-handwriting text-lg italic text-left">
          {images[index].text}
        </p>
        <div className="absolute bottom-2 right-4 text-black/20 text-[10px]">
          {index + 1} / {images.length} • tap →
        </div>
      </motion.div>
    </div>
  );
}
function OpeningLetter() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="perspective-1000 w-72 h-96 relative cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
      <motion.div
        className="w-full h-full relative transition-all duration-700"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: isOpen ? -180 : 0 }} // 3D Flip effect
      >
        {/* Front Face: The Invitation */}
        <div className="absolute inset-0 backface-hidden bg-[#e0c3fc] rounded-2xl flex flex-col items-center justify-center p-6 border-4 border-white/30">
          <h3 className="text-purple-900 font-bold text-lg mb-2 text-center">For my Sothuuuuuu :)</h3>
          <div className="w-full h-48 bg-white/50 rounded-lg flex items-center justify-center text-5xl">🎂</div>
          <p className="mt-4 text-purple-900/60 text-xs uppercase tracking-tighter">Tap to open</p>
        </div>

        {/* Back Face: The Heartfelt Message */}
        <div 
          className="absolute inset-0 backface-hidden bg-white text-gray-800 rounded-2xl p-6 overflow-y-auto border-4 border-[#e0c3fc]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <p className="text-sm leading-relaxed italic">
            "Happy New Year to my favorite human ever! 🥂✨</p><br></br>
             <p>I was just sitting here thinking about the past year🤔​, and honestly, it’s kind of unfair how much I like you​🥹​. Like, it’s actually getting ridiculous at this point​🫠​. Thank you for being the person who handles my moods, laughs at my jokes (even the bad ones), and makes every single day feel like a highlight reel​​😚​💞​💋​. </p><br></br>
             <p>I know everyone is out here making big resolutions to change their lives, but I’m over here looking at you like... 'Nah, I’m good​​​​😌​​.' If 2026 is just us doing exactly what we’re doing—napping together, eating way too much good food, and me annoying you until you smile—then it’s already going to be the best year ever​🥰​🫂​. </p><br></br>
             <p>My only real resolution is to love you even harder​​💝​, kiss you more often​​💋​, and maybe finally win an argument (but let's not get unrealistic)​​​😌​. You’re my best friend​​​🤍​, my literal person​​​​🩷​, and the best thing I’m taking with me into this New Year​​​​​💎​🌏​. </p><br></br>
             <p>Now come here and give me my midnight kiss​​​​​💋​💋​💋​ so we can officially start our next chapter!​​​​​​🫂​ I love you more than words​​​​​​❤️‍🩹​ (and definitely more than Kuzhimandhi​​​​​​​😁​)!"</p>
        
        </div>
      </motion.div>
    </div>
  );
}