import { motion } from 'motion/react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend: {
    value: number;
    isUp: boolean;
  };
  delay?: number;
}

export const StatCard = ({ title, value, unit, icon: Icon, trend, delay = 0 }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4 }}
      className="kinetic-card p-6 shadow-sm hover:shadow-md"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-2.5 bg-surface-muted rounded-xl text-brand-primary">
          <Icon size={22} />
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold ${
          trend.isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
        }`}>
          {trend.isUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {trend.isUp ? '+' : '-'}{trend.value}%
        </div>
      </div>
      
      <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-1">
        {title}
      </p>
      
      <div className="flex items-baseline gap-1">
        <h3 className="text-3xl font-extrabold font-headline tracking-tight text-slate-900">
          {value}
        </h3>
        {unit && <span className="text-sm font-medium text-slate-400">{unit}</span>}
      </div>
    </motion.div>
  );
};
