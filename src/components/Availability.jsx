export default function Availability() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-lg font-semibold">Car Availability</h3>
        <span className="text-sm text-gray-400">Check in real time</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Car number */}
        <div>
          <label className="text-xs text-gray-500 mb-1 block">
            Car number
          </label>
          <input
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter car number"
          />
        </div>

        {/* Date */}
        <div>
          <label className="text-xs text-gray-500 mb-1 block">
            Date
          </label>
          <input
            type="date"
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Time */}
        <div>
          <label className="text-xs text-gray-500 mb-1 block">
            Time
          </label>
          <input
            type="time"
            className="w-full border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Button */}
        <div className="flex items-end">
          <button className="w-full bg-blue-600 text-white py-2.5 rounded-xl hover:bg-blue-700 transition font-medium">
            Check Availability
          </button>
        </div>
      </div>
    </div>
  );
}
