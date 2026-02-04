// src/components/Header.jsx
import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="flex justify-between items-center mb-6">
      
      <h2 className="text-2xl font-semibold text-white">
        Dashboard
      </h2>

      <div className="flex items-center gap-4">
        
        <div className="relative">
          <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search..."
            className="bg-slate-800 text-white pl-10 pr-4 py-2 rounded-lg outline-none"
          />
        </div>

        <Bell className="text-slate-300 cursor-pointer" />

        <img
          src="https://i.pravatar.cc/40"
          className="w-10 h-10 rounded-full"
        />
      </div>
    </header>
  );
}
