import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="min-h-screen bg-brand-dark">
      <Sidebar />
      <Navbar />
      <main className="pt-16 md:pl-64 min-h-screen">
        <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 animate-fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
