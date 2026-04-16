import { motion } from 'motion/react';
import { MoreHorizontal } from 'lucide-react';

const logs = [
  { exitPool: '07:30', noPolisi: 'B 1234 ABC', driver: 'Marcus Thorne', ritase: 3, status: 'Operational', time: '2 mins ago', shift: 'DAY SHIFT' },
  { exitPool: '19:45', noPolisi: 'B 5678 DEF', driver: 'Elena Rodriguez', ritase: 2, status: 'Maintenance', time: '14 mins ago', shift: 'NIGHT SHIFT' },
  { exitPool: '08:15', noPolisi: 'B 9012 GHI', driver: 'Simon Hayes', ritase: 4, status: 'Inactive', time: '1 hour ago', shift: 'DAY SHIFT' },
  { exitPool: '20:30', noPolisi: 'B 3456 JKL', driver: 'Amara Okafor', ritase: 1, status: 'Operational', time: '3 hours ago', shift: 'NIGHT SHIFT' },
  { exitPool: '09:00', noPolisi: 'B 7890 MNO', driver: 'David Chen', ritase: 2, status: 'Warning', time: '5 hours ago', shift: 'DAY SHIFT' },
  { exitPool: '21:15', noPolisi: 'B 2233 PQR', driver: 'Sarah Jenkins', ritase: 3, status: 'Operational', time: '6 hours ago', shift: 'NIGHT SHIFT' },
];

const getStatusStyles = (status: string) => {
  switch (status) {
    case 'Operational': return 'bg-emerald-50 text-emerald-600';
    case 'Maintenance': return 'bg-indigo-50 text-indigo-600';
    case 'Warning': return 'bg-amber-50 text-amber-600';
    case 'Inactive': return 'bg-slate-100 text-slate-500';
    default: return 'bg-slate-100 text-slate-500';
  }
};

export const FleetTable = ({ delay = 0.6 }: { delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="kinetic-card overflow-hidden shadow-sm flex flex-col h-full"
    >
      <div className="p-8 pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h4 className="text-lg font-bold font-headline text-slate-900">Recent Fleet Logs</h4>
          <p className="text-xs text-slate-500 font-medium">Transaction history across the network</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-surface-muted text-slate-700 text-xs font-bold rounded-lg hover:bg-surface-accent transition-colors">
            Filter
          </button>
        </div>
      </div>

      <div className="overflow-x-auto flex-1 max-h-[400px] overflow-y-auto custom-scrollbar">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 z-10">
            <tr className="bg-surface-muted">
              <th className="text-left py-4 px-8 text-[10px] font-bold uppercase tracking-widest text-slate-400 font-sans">Exit Pool</th>
              <th className="text-left py-4 px-8 text-[10px] font-bold uppercase tracking-widest text-slate-400 font-sans">No Polisi</th>
              <th className="text-left py-4 px-8 text-[10px] font-bold uppercase tracking-widest text-slate-400 font-sans">Driver</th>
              <th className="text-left py-4 px-8 text-[10px] font-bold uppercase tracking-widest text-slate-400 font-sans">Ritase</th>
              <th className="text-left py-4 px-8 text-[10px] font-bold uppercase tracking-widest text-slate-400 font-sans">Status</th>
              <th className="text-left py-4 px-8 text-[10px] font-bold uppercase tracking-widest text-slate-400 font-sans">Last Update</th>
              <th className="text-left py-4 px-8 text-[10px] font-bold uppercase tracking-widest text-slate-400 font-sans">Shift</th>
              <th className="text-right py-4 px-8 text-[10px] font-bold uppercase tracking-widest text-slate-400 font-sans">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-accent/30">
            {logs.map((log, index) => (
              <motion.tr 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: delay + (index * 0.05) }}
                className="hover:bg-surface-muted/30 transition-colors group cursor-pointer"
              >
                <td className="py-4 px-8 text-sm font-medium text-slate-700">{log.exitPool}</td>
                <td className="py-4 px-8 text-sm font-bold text-brand-primary">{log.noPolisi}</td>
                <td className="py-4 px-8 text-sm font-medium text-slate-700">{log.driver}</td>
                <td className="py-4 px-8 text-sm text-slate-500">{log.ritase}</td>
                <td className="py-4 px-8">
                  <span className={`px-3 py-1 rounded-full text-[11px] font-bold ${getStatusStyles(log.status)}`}>
                    {log.status}
                  </span>
                </td>
                <td className="py-4 px-8 text-xs text-slate-400 italic">{log.time}</td>
                <td className="py-4 px-8 text-sm text-slate-500">{log.shift}</td>
                <td className="py-4 px-8 text-right">
                  <button className="p-1 text-slate-300 group-hover:text-brand-primary transition-colors">
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="p-6 border-t border-surface-accent/30 flex justify-center bg-white">
        <button className="text-brand-primary font-bold text-xs hover:underline transition-all">
          View All Active Dispatches
        </button>
      </div>
    </motion.div>
  );
};
