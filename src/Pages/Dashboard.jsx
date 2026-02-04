import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";
import StatCard from "../components/StatCard";
import Availability from "../components/Availability";
import StatusTable from "../components/StatusTable";

export default function Dashboard() {
  return (
    <div className="flex bg-[#F5F6FA] min-h-screen">
      <Sidebar />

      <main className="flex-1 p-6">
        <TopBar />

        <div className="grid grid-cols-3 gap-6 mb-6">
          <StatCard title="Income" value="$9460.00" percent="↓ 1.5%" down />
          <StatCard title="Expenses" value="$5660.00" percent="↑ 2.5%" />
        </div>

        <Availability />

        <div className="mt-6">
          <StatusTable />
        </div>
      </main>
    </div>
  );
}
