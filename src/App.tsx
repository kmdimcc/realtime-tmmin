import { motion } from 'motion/react';
import { 
  Truck, 
  Timer, 
  Warehouse, 
  Navigation, 
  PackageCheck,
  Search, 
} from 'lucide-react';
import { StatCard } from './components/StatCard';
import { FleetChart } from './components/FleetChart';
import { FleetTable } from './components/FleetTable';

export default function App() {
  return (
    <div className="min-h-screen bg-surface-base">
      {/* Main Content */}
      <main className="flex flex-col">
        {/* Header */}
        <header className="glass-nav px-6 md:px-10 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-brand-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-primary/20">
                <Truck size={20} strokeWidth={2.5} />
              </div>
              <h1 className="text-xl font-black font-headline text-brand-primary">FleetIntel</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search fleet, routes..." 
                className="bg-surface-muted border-none rounded-full pl-10 pr-4 py-2 text-sm w-64 focus:ring-2 focus:ring-brand-primary/20 transition-all"
              />
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-10">
          {/* Welcome Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-1"
          >
            <h2 className="text-3xl font-black font-headline text-slate-900 tracking-tight">Dashboard Overview</h2>
            <p className="text-slate-500 font-medium text-sm">Real-time TMMIN Monitoring</p>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <StatCard 
              title="Total Fleet" 
              value="1,248" 
              icon={Truck} 
              trend={{ value: 2.5, isUp: true }} 
              delay={0.1}
            />
            <StatCard 
              title="Belum Berangkat" 
              value="142" 
              unit="units"
              icon={Timer} 
              trend={{ value: 8, isUp: false }} 
              delay={0.2}
            />
            <StatCard 
              title="InPDC" 
              value="324" 
              unit="units"
              icon={Warehouse} 
              trend={{ value: 12, isUp: true }} 
              delay={0.3}
            />
            <StatCard 
              title="OnTheWay" 
              value="642" 
              unit="units"
              icon={Navigation} 
              trend={{ value: 4.5, isUp: true }} 
              delay={0.4}
            />
            <StatCard 
              title="Unloading" 
              value="140" 
              unit="units"
              icon={PackageCheck} 
              trend={{ value: 2.1, isUp: true }} 
              delay={0.5}
            />
          </div>

          {/* Visualization Section */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
            <div className="xl:col-span-5">
              <FleetChart delay={0.6} />
            </div>
            <div className="xl:col-span-7">
              <FleetTable delay={0.7} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
