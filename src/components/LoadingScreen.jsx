import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  
  const statusMessages = [
    "Initializing ServiceOS Engine...",
    "Securing encrypted connection...",
    "Loading contractor automation modules...",
    "Syncing real-time lead analytics...",
    "Configuring AI qualification core...",
    "Finalizing dashboard interface...",
    "Ready for launch."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 800);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    const statusTimer = setInterval(() => {
      setStatusIndex(prev => (prev < statusMessages.length - 1 ? prev + 1 : prev));
    }, 400);

    return () => {
      clearInterval(timer);
      clearInterval(statusTimer);
    };
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
      className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center p-6 overflow-hidden"
    >
      {/* Background Depth Layers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-white/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-white/5 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-md w-full relative">
        {/* Animated Logo */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center mb-16"
        >
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-white/10">
            <span className="text-background font-display text-3xl font-bold">B</span>
          </div>
          <h1 className="text-2xl font-display font-medium tracking-[0.2em] text-primary">BASE44</h1>
          <p className="text-primary-muted text-xs mt-2 tracking-[0.1em] uppercase">Enterprise Service OS</p>
        </motion.div>

        {/* Progress Bar Container */}
        <div className="space-y-6">
          <div className="h-[2px] w-full bg-border relative overflow-hidden rounded-full">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="absolute top-0 left-0 h-full bg-primary"
            />
          </div>

          <div className="flex justify-between items-center text-[10px] tracking-widest uppercase text-primary-muted font-medium">
            <div className="flex items-center gap-2">
              <span className="w-1 h-1 bg-primary rounded-full animate-ping" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={statusIndex}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {statusMessages[statusIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <span>{progress}%</span>
          </div>
        </div>

        {/* System Logs (Micro Interaction) */}
        <div className="mt-12 grid grid-cols-2 gap-4">
          {[...Array(4)].map((_, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + (i * 0.1) }}
              className="h-1 bg-border/30 rounded-full overflow-hidden"
            >
              <motion.div 
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                className="h-full w-20 bg-primary/20"
              />
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 text-[10px] text-primary-muted/30 tracking-[0.3em] uppercase"
      >
        Boot Sequence v4.4.2
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;
