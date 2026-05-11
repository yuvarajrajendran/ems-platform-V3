export default function EMSCapacityPlatform() {
  const kpis = [
    { title: 'Demand vs Capacity', value: '92%', status: 'Healthy' },
    { title: 'Overall Utilization', value: '87%', status: 'Balanced' },
    { title: 'Primary Bottleneck', value: 'SMT Line 3', status: 'Critical' },
    { title: 'OT Requirement', value: '6 hrs/day', status: 'Required' },
  ];

  const workcenters = [
    { name: 'SMT Line 1', utilization: 78, color: 'bg-green-500' },
    { name: 'SMT Line 2', utilization: 91, color: 'bg-yellow-500' },
    { name: 'SMT Line 3', utilization: 118, color: 'bg-red-500' },
    { name: 'Assembly Line', utilization: 82, color: 'bg-green-500' },
    { name: 'Testing', utilization: 96, color: 'bg-yellow-500' },
  ];

  const scenarios = [
    {
      title: 'Add Third Shift',
      impact: '+14% Capacity',
      cost: 'Medium',
      result: 'Constraint Removed',
    },
    {
      title: 'Reduce Setup by 15%',
      impact: '+9% Capacity',
      cost: 'Low',
      result: 'Best ROI',
    },
    {
      title: 'Add SMT Machine',
      impact: '+22% Capacity',
      cost: 'High',
      result: 'Long-term Gain',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-4xl font-bold">EMS Capacity Intelligence Platform</h1>
          <p className="text-slate-600 mt-2">
            Industrial Engineering Decision Intelligence System
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg px-5 py-3 border border-slate-200">
          <p className="text-sm text-slate-500">Simulation Confidence</p>
          <p className="text-2xl font-bold text-green-600">82%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        {kpis.map((kpi) => (
          <div
            key={kpi.title}
            className="bg-white rounded-2xl p-5 shadow-md border border-slate-200"
          >
            <p className="text-slate-500 text-sm">{kpi.title}</p>
            <h2 className="text-3xl font-bold mt-2">{kpi.value}</h2>
            <span className="inline-block mt-3 text-xs bg-slate-100 px-3 py-1 rounded-full">
              {kpi.status}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        <div className="xl:col-span-2 bg-white rounded-3xl shadow-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-semibold">Workcenter Utilization Heatmap</h2>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-xl">
              View Details
            </button>
          </div>

          <div className="space-y-4">
            {workcenters.map((wc) => (
              <div key={wc.name}>
                <div className="flex justify-between mb-1">
                  <span className="font-medium">{wc.name}</span>
                  <span>{wc.utilization}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-4 overflow-hidden">
                  <div
                    className={`${wc.color} h-4 rounded-full`}
                    style={{ width: `${Math.min(wc.utilization, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6">
          <h2 className="text-2xl font-semibold mb-5">AI IE Copilot</h2>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-4">
            <p className="text-sm text-slate-500 mb-2">User Query</p>
            <p className="font-medium">
              “Why can’t we meet Week 32 demand?”
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
            <p className="text-sm text-blue-600 mb-2">AI Insight</p>
            <p className="text-sm leading-6">
              SMT Line 3 reaches 118% utilization due to Model X changeover losses.
              Reducing setup time by 12% unlocks approximately 9% additional capacity
              without increasing manpower.
            </p>
          </div>

          <div className="mt-5 flex gap-2 flex-wrap">
            <button className="bg-slate-900 text-white px-3 py-2 rounded-xl text-sm">
              Simulate OT
            </button>
            <button className="bg-slate-900 text-white px-3 py-2 rounded-xl text-sm">
              Add Shift
            </button>
            <button className="bg-slate-900 text-white px-3 py-2 rounded-xl text-sm">
              Reduce Downtime
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-2xl font-semibold">Scenario Simulator</h2>
            <button className="bg-green-600 text-white px-4 py-2 rounded-xl">
              Run Simulation
            </button>
          </div>

          <div className="space-y-4">
            {scenarios.map((scenario) => (
              <div
                key={scenario.title}
                className="border border-slate-200 rounded-2xl p-4 hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold text-lg">{scenario.title}</h3>
                    <p className="text-slate-500 text-sm mt-1">
                      {scenario.result}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-green-600 font-bold text-lg">
                      {scenario.impact}
                    </p>
                    <p className="text-sm text-slate-500">
                      Cost: {scenario.cost}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6">
          <h2 className="text-2xl font-semibold mb-5">Site Comparison</h2>

          <div className="space-y-5">
            {[
              { site: 'Chennai Plant', cap: '78%', risk: 'Low' },
              { site: 'Bangalore Plant', cap: '91%', risk: 'Medium' },
              { site: 'Pune Plant', cap: '104%', risk: 'High' },
            ].map((site) => (
              <div key={site.site} className="border border-slate-200 rounded-2xl p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold">{site.site}</h3>
                    <p className="text-sm text-slate-500 mt-1">
                      Capacity Utilization
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold">{site.cap}</p>
                    <p className="text-sm text-slate-500">Risk: {site.risk}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-semibold">Line Deep Dive</h2>

          <div className="flex gap-3">
            <button className="bg-orange-500 text-white px-4 py-2 rounded-xl">
              Add Machine
            </button>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-xl">
              Change Staffing
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
            <p className="text-slate-500 text-sm">Rated Capacity</p>
            <h3 className="text-3xl font-bold mt-2">12,400 hrs</h3>
          </div>

          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
            <p className="text-slate-500 text-sm">Effective Capacity</p>
            <h3 className="text-3xl font-bold mt-2">9,860 hrs</h3>
          </div>

          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
            <p className="text-slate-500 text-sm">Downtime Loss</p>
            <h3 className="text-3xl font-bold mt-2">18%</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
