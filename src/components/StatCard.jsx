export default function StatCard({ title, value, percent, down }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <div className="flex justify-between mb-4">
        <h3 className="font-medium">{title}</h3>
        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
          Today
        </span>
      </div>

      <h2 className="text-2xl font-semibold mb-2">{value}</h2>

      <p
        className={`text-sm ${
          down ? "text-red-500" : "text-green-500"
        }`}
      >
        {percent}
      </p>

      <p className="text-sm text-gray-400 mt-2">
        Compared to yesterday
      </p>
    </div>
  );
}
