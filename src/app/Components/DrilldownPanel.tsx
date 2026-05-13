export default function DrilldownPanel() {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-semibold mb-4">
        Drilldown Analysis
      </h2>

      <div className="space-y-2">
        <p>Downtime Loss: ₹12L</p>
        <p>Top Bottleneck: CNC Line 2</p>
        <p>Scrap Rate: 4.2%</p>
      </div>
    </div>
  );
}