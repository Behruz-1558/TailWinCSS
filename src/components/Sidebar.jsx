import {
  LayoutDashboard,
  Users,
  BookOpen,
  Bell,
  Settings,
  FileText,
  CreditCard,
  RefreshCw,
  Car,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-72  bg-[#0F0F0F] text-white  flex flex-col p-6">
      <h1 className="text-xl font-bold mb-8">
        <span className="text-blue-500">V</span> CAR RENT
      </h1>

      <nav className="space-y-2 flex-1">
        <Item icon={<LayoutDashboard />} text="Dashboard" active />
        <Item icon={<Users />} text="Drivers" />
        <Item icon={<BookOpen />} text="Bookings" />
        <Item icon={<Bell />} text="Notifications" />
        <Item icon={<Settings />} text="Settings" />

        <div className="mt-6 text-sm text-gray-400">Report</div>

        <Item icon={<CreditCard />} text="Payment Details" />
        <Item icon={<RefreshCw />} text="Transactions" />
        <Item icon={<Car />} text="Car Report" />
      </nav>

      <button className="bg-[#1F1F1F] py-3 rounded-xl flex items-center justify-center gap-2">
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}

function Item({ icon, text, active }) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer
      ${
        active
          ? "bg-blue-600"
          : "hover:bg-[#1F1F1F] text-gray-300"
      }`}
    >
      {icon}
      {text}
    </div>
  );
}
