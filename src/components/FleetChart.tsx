import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const data = [
  { name: 'DAY SHIFT', belumBerangkat: 40, inPDC: 120, onTheWay: 280, unloading: 60 },
  { name: 'NIGHT SHIFT', belumBerangkat: 30, inPDC: 100, onTheWay: 240, unloading: 50 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-md border border-surface-accent/30 p-3 rounded-xl shadow-xl shadow-slate-200/50">
        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">{label}</p>
        <div className="space-y-1.5">
          {payload.map((entry: any, index: number) => (
            <div key={index} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.fill }} />
                <span className="text-[11px] font-bold text-slate-600 capitalize">
                  {entry.name === 'inPDC' ? 'InPDC' : entry.name.replace(/([A-Z])/g, ' $1').trim()}
                </span>
              </div>
              <span className="text-[11px] font-black text-slate-900">{entry.value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

export const FleetChart = ({ delay = 0.4 }: { delay?: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      className="kinetic-card p-8 shadow-sm"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h4 className="text-lg font-bold font-headline text-slate-900">Unit Status per Shift</h4>
          <p className="text-xs text-slate-500 font-medium">Distribution across operational shifts</p>
        </div>
      </div>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            barGap={20}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 11 }}
            />
            <Tooltip 
              cursor={{ fill: '#f1f5f9', radius: 4 }}
              content={<CustomTooltip />}
            />
            <Legend 
              verticalAlign="top" 
              align="right" 
              iconType="circle"
              wrapperStyle={{ paddingBottom: '20px', fontSize: '12px', fontWeight: 500 }}
              formatter={(value) => (
                <span className="capitalize">
                  {value === 'inPDC' ? 'InPDC' : value.replace(/([A-Z])/g, ' $1').trim()}
                </span>
              )}
            />
            <Bar dataKey="belumBerangkat" stackId="a" fill="#94a3b8" barSize={60} />
            <Bar dataKey="inPDC" stackId="a" fill="#4edea3" />
            <Bar dataKey="onTheWay" stackId="a" fill="#3525cd" />
            <Bar dataKey="unloading" stackId="a" fill="#e2dfff" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
