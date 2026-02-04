export default function StatusTable() {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-lg font-semibold">Live Car Status</h3>
        <button className="text-sm text-gray-500 hover:text-black transition">
          Filter
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-separate border-spacing-y-3">
          <thead className="text-gray-400">
            <tr>
              <th className="text-left px-3">No.</th>
              <th className="text-left px-3">Car no.</th>
              <th className="text-left px-3">Driver</th>
              <th className="text-left px-3">Status</th>
              <th className="text-left px-3">Earning</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            <Row
              no="01"
              car="6465"
              name="Alex Noman"
              status="Completed"
              price="$35.44"
            />
            <Row
              no="02"
              car="5665"
              name="Razib Rahman"
              status="Pending"
              price="$0.00"
            />
            <Row
              no="03"
              car="1755"
              name="Luke Norton"
              status="In route"
              price="$23.50"
            />
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Row({ no, car, name, status, price }) {
  const statusStyle = {
    Completed: "bg-green-100 text-green-600",
    Pending: "bg-blue-100 text-blue-600",
    "In route": "bg-red-100 text-red-600",
  };

  return (
    <tr className="bg-gray-50 hover:bg-gray-100 transition rounded-xl">
      <td className="px-3 py-3 font-medium">{no}</td>

      <td className="px-3 py-3">
        <span className="bg-white px-3 py-1 rounded-lg shadow-sm">
          {car}
        </span>
      </td>

      <td className="px-3 py-3 font-medium">{name}</td>

      <td className="px-3 py-3">
        <span
          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${statusStyle[status]}`}
        >
          <span className="w-2 h-2 rounded-full bg-current"></span>
          {status}
        </span>
      </td>

      <td className="px-3 py-3 font-medium">{price}</td>

      <td className="px-3 py-3">
        <button className="bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 transition">
          Details
        </button>
      </td>
    </tr>
  );
}
