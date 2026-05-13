export default function ScenarioSimulator() {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-semibold mb-4">
        Scenario Simulator
      </h2>

      <div className="space-y-3">
        <input
          type="range"
          className="w-full"
        />

        <p>Demand Increase: +15%</p>

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Simulate
        </button>
      </div>
    </div>
  );
}