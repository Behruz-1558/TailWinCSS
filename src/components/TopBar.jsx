import { Bell, Search } from "lucide-react";

export default function TopBar() {
  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <h2 className="text-xl font-semibold">Todays Statistics</h2>
        <p className="text-sm text-gray-500">
          Tue, 14 Nov, 2022, 11:30 AM
        </p>
      </div>

      <div className="flex items-center gap-4">
        <Bell className="text-gray-500" />
        <div className="relative">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            className="pl-10 pr-4 py-2 rounded-xl border outline-none"
            placeholder="Search here"
          />
        </div>
      </div>
    </div>
  );
}
