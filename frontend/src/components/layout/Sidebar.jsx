import { NavLink } from 'react-router-dom';
import { LayoutDashboard, PieChart, BarChart3, Wallet, Lightbulb, FileText } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/explorer', label: 'Cost Explorer', icon: PieChart },
  { path: '/charts', label: 'Charts', icon: BarChart3 },
  { path: '/budgets', label: 'Budgets', icon: Wallet },
  { path: '/optimization', label: 'Optimization', icon: Lightbulb },
  { path: '/reports', label: 'Reports', icon: FileText }
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-[#0B1120] border-r border-brand-border z-40 hidden md:flex flex-col">
      <div className="h-16 flex items-center px-6 border-b border-brand-border">
        <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center mr-3">
          <span className="font-bold text-white">C</span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Cloud<span className="text-cyan-400">Cost</span></h1>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive 
                  ? 'bg-brand-card text-white border border-brand-border shadow-lg shadow-purple-500/10' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
