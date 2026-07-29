import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export const CustomToast: React.FC<ToastProps> = ({ message }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#111827] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-slate-700/60 backdrop-blur-md"
        >
          <div className="w-8 h-8 rounded-full bg-[#FF7A59]/20 flex items-center justify-center text-[#FF7A59]">
            <CheckCircle2 className="w-5 h-5 text-[#FF7A59]" />
          </div>
          <p className="text-sm font-medium pr-2 text-slate-100">{message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
