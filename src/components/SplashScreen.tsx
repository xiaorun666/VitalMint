import { motion } from 'motion/react';
import { Leaf } from 'lucide-react';

export default function SplashScreen() {
  return (
    <div className="fixed inset-0 bg-[#F0FDF4] flex flex-col items-center justify-center z-[100]">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center gap-6"
      >
        <div className="w-24 h-24 bg-emerald-600 rounded-3xl flex items-center justify-center shadow-xl shadow-emerald-200/50">
          <Leaf size={48} className="text-white" />
        </div>
        
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-3xl font-bold text-emerald-900 tracking-wider">VitalMint</h1>
          <div className="h-px w-12 bg-emerald-200 my-2"></div>
          <p className="text-emerald-700/80 font-medium tracking-[0.2em] text-sm">
            观照周期秩序 · 建造生命活力
          </p>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-12 flex flex-col items-center gap-1"
      >
        <p className="text-[10px] text-emerald-900/30 uppercase tracking-widest font-bold">
          Powered by Mint-Energy Tech
        </p>
      </motion.div>
    </div>
  );
}
