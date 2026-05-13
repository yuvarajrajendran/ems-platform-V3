export default function Filters() {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-semibold mb-4">
        Filters
      </h2>

      <div className="space-y-3">
        <select className="w-full border p-2 rounded">
          <option>All Plants</option>
        </select>

        <select className="w-full border p-2 rounded">
          <option>All Products</option>
        </select>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Apply
        </button>
      </div>
    </div>
  );
}