export default function WorkcenterHeatmap() {
  const cells = [
    "bg-red-500",
    "bg-yellow-400",
    "bg-green-500",
    "bg-red-400",
    "bg-green-400",
    "bg-yellow-500",
  ];

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-semibold mb-4">
        Workcenter Heatmap
      </h2>

      <div className="grid grid-cols-3 gap-3">
        {cells.map((color, index) => (
          <div
            key={index}
            className={`${color} h-20 rounded`}
          />
        ))}
      </div>
    </div>
  );
}