"use client";

import { useMemo, useState } from "react";

import {
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
  Line,
  BarChart,
  Bar,
} from "recharts";

export default function EMSCapacityPlatform() {

  const [selectedSite, setSelectedSite] =
    useState("Chennai");

  const [selectedProduct, setSelectedProduct] =
    useState("Automotive ECU");

  const [selectedKPI, setSelectedKPI] =
    useState("Available Capacity");

  const [demandIncrease, setDemandIncrease] =
    useState(15);

  const [setupReduction, setSetupReduction] =
    useState(10);

  const [additionalLines, setAdditionalLines] =
    useState(1);

  /* ---------------- BASE DATA ---------------- */

  const demandData = [
    { month: "Jan", demand: 8200, capacity: 9000 },
    { month: "Feb", demand: 8600, capacity: 9000 },
    { month: "Mar", demand: 9100, capacity: 9000 },
    { month: "Apr", demand: 9800, capacity: 9000 },
    { month: "May", demand: 10200, capacity: 9200 },
    { month: "Jun", demand: 10800, capacity: 9500 },
    { month: "Jul", demand: 11200, capacity: 9600 },
    { month: "Aug", demand: 11800, capacity: 9700 },
    { month: "Sep", demand: 12000, capacity: 9800 },
    { month: "Oct", demand: 12200, capacity: 9900 },
    { month: "Nov", demand: 12800, capacity: 10000 },
    { month: "Dec", demand: 13200, capacity: 10200 },
  ];

  const manpowerData = [
    { name: "SMT", manpower: 45 },
    { name: "Assembly", manpower: 62 },
    { name: "Testing", manpower: 28 },
    { name: "Packing", manpower: 15 },
  ];

  const workcenters = [
    {
      name: "SMT Line 1",
      utilization: 78,
      downtime: "4%",
      quality: "98.6%",
      throughput: "12.4K boards/day",
      feederLoss: "2.1%",
      color: "bg-green-500",
    },
    {
      name: "SMT Line 2",
      utilization: 92,
      downtime: "8%",
      quality: "97.8%",
      throughput: "14.8K boards/day",
      feederLoss: "4.2%",
      color: "bg-yellow-500",
    },
    {
      name: "SMT Line 3",
      utilization: 118,
      downtime: "16%",
      quality: "94.2%",
      throughput: "18.6K boards/day",
      feederLoss: "9.8%",
      color: "bg-red-500",
    },
    {
      name: "Final Assembly",
      utilization: 84,
      downtime: "5%",
      quality: "98.1%",
      throughput: "9.4K units/day",
      feederLoss: "1.4%",
      color: "bg-green-500",
    },
  ];

  const manpowerSplit = [
    {
      type: "SMT Operators",
      hours: 480,
      efficiency: "94%",
    },
    {
      type: "Assembly Operators",
      hours: 620,
      efficiency: "91%",
    },
    {
      type: "Quality Inspectors",
      hours: 140,
      efficiency: "97%",
    },
    {
      type: "Maintenance Technicians",
      hours: 90,
      efficiency: "88%",
    },
    {
      type: "Overtime Labor",
      hours: 210,
      efficiency: "76%",
    },
  ];

  const machineHours = [
    {
      type: "Planned Production",
      hours: 620,
      color: "bg-green-500",
    },
    {
      type: "Setup & Changeover",
      hours: 110,
      color: "bg-yellow-500",
    },
    {
      type: "Breakdown Loss",
      hours: 85,
      color: "bg-red-500",
    },
    {
      type: "Preventive Maintenance",
      hours: 32,
      color: "bg-blue-500",
    },
    {
      type: "Idle / Waiting",
      hours: 45,
      color: "bg-slate-400",
    },
  ];

  const oeeData = [
    {
      metric: "Availability",
      value: "89.2%",
    },
    {
      metric: "Performance",
      value: "93.1%",
    },
    {
      metric: "Quality",
      value: "98.4%",
    },
    {
      metric: "Overall OEE",
      value: "81.7%",
    },
  ];

  const shiftLoading = [
    {
      shift: "Shift A",
      load: "92%",
    },
    {
      shift: "Shift B",
      load: "104%",
    },
    {
      shift: "Shift C",
      load: "76%",
    },
  ];

  const sites = [
    {
      site: "Chennai",
      utilization: "78%",
      labor: "₹185/hr",
      logistics: "Medium",
      strength: "Low-cost EMS hub",
      recommendation: "Best Cost Option",
    },
    {
      site: "China",
      utilization: "91%",
      labor: "₹340/hr",
      logistics: "Low",
      strength: "High automation capability",
      recommendation: "Balanced Supply",
    },
    {
      site: "Brazil",
      utilization: "104%",
      labor: "₹410/hr",
      logistics: "High",
      strength: "LATAM market proximity",
      recommendation: "Shift Load Out",
    },
  ];

  /* ---------------- CALCULATIONS ---------------- */

  const baseCapacity = 10200;

  const projectedDemand =
    Math.round(
      13200 * (1 + demandIncrease / 100)
    );

  const projectedCapacity =
    Math.round(
      baseCapacity +
      additionalLines * 1200 +
      setupReduction * 40
    );

  const utilization =
    Math.round(
      (projectedDemand / projectedCapacity) * 100
    );

  const riskLevel =
    utilization > 105
      ? "HIGH"
      : utilization > 90
      ? "MEDIUM"
      : "LOW";

  const downtimeLoss =
    Math.round(
      (100 - setupReduction) * 180000
    );

  const overtimeCost =
    Math.round(
      demandIncrease * 85000
    );

  const savings =
    Math.round(
      additionalLines * 1200000 +
      setupReduction * 250000
    );

  /* ---------------- DYNAMIC FORECAST ---------------- */

  const dynamicForecast = useMemo(() => {
    return demandData.map((item) => ({
      ...item,
      forecastDemand: Math.round(
        item.demand * (1 + demandIncrease / 100)
      ),
      optimizedCapacity: Math.round(
        item.capacity +
        additionalLines * 1200 +
        setupReduction * 40
      ),
    }));
  }, [
    demandIncrease,
    setupReduction,
    additionalLines,
  ]);

  /* ---------------- KPI ---------------- */

  const kpis = [
    {
      title: "Projected Utilization",
      value: `${utilization}%`,
      status:
        utilization > 100
          ? "Overloaded"
          : "Healthy",
      color:
        utilization > 100
          ? "bg-red-500"
          : "bg-green-500",
    },
    {
      title: "Projected Demand",
      value:
        projectedDemand.toLocaleString("en-IN"),
      status: "Forecast",
      color: "bg-blue-500",
    },
    {
      title: "Available Capacity",
      value:
        projectedCapacity.toLocaleString("en-IN"),
      status: "Optimized",
      color: "bg-indigo-500",
    },
    {
      title: "Risk Level",
      value: riskLevel,
      status: "AI Prediction",
      color:
        riskLevel === "HIGH"
          ? "bg-red-500"
          : riskLevel === "MEDIUM"
          ? "bg-yellow-500"
          : "bg-green-500",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 p-6">

      {/* HEADER */}

      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-8">

        <div>
          <h1 className="text-5xl font-bold">
            EMS Capacity Intelligence Platform
          </h1>

          <p className="text-slate-600 mt-2 text-lg">
            AI-Driven Industrial Engineering Control Tower
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl px-6 py-5 border border-slate-200">
          <p className="text-sm text-slate-500">
            AI Forecast Confidence
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            89%
          </h2>
        </div>

      </div>

      {/* FILTERS */}

      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 mb-8">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

          <select
            value={selectedSite}
            onChange={(e) =>
              setSelectedSite(e.target.value)
            }
            className="border border-slate-300 rounded-2xl p-3"
          >
            <option>Chennai</option>
            <option>China</option>
            <option>Brazil</option>
          </select>

          <select
            value={selectedProduct}
            onChange={(e) =>
              setSelectedProduct(e.target.value)
            }
            className="border border-slate-300 rounded-2xl p-3"
          >
            <option>Automotive ECU</option>
            <option>Telematics PCB</option>
            <option>Router Board</option>
            <option>Medical Controller</option>
            <option>EV Power Module</option>
          </select>

          <select className="border border-slate-300 rounded-2xl p-3">
            <option>12 Month Forecast</option>
            <option>6 Month Forecast</option>
            <option>24 Month Forecast</option>
          </select>

          <button className="bg-blue-600 text-white rounded-2xl p-3">
            Apply Intelligence Filters
          </button>

        </div>

      </div>

      {/* KPI */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        {kpis.map((kpi) => (
          <div
            key={kpi.title}
            onClick={() =>
              setSelectedKPI(kpi.title)
            }
            className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6 cursor-pointer hover:scale-105 transition"
          >

            <div className={`w-4 h-4 rounded-full ${kpi.color}`} />

            <p className="text-slate-500 text-sm mt-4">
              {kpi.title}
            </p>

            <h2 className="text-4xl font-bold mt-3">
              {kpi.value}
            </h2>

            <span className="inline-block mt-4 text-xs bg-slate-100 px-3 py-1 rounded-full">
              {kpi.status}
            </span>

          </div>
        ))}

      </div>

      {/* EXTRA KPI */}

      <div className="grid grid-cols-2 xl:grid-cols-5 gap-5 mb-8">

        <div className="bg-white rounded-3xl p-5 border border-slate-200">
          <p className="text-sm text-slate-500">
            Throughput
          </p>

          <h3 className="text-3xl font-bold mt-2">
            18.4K/day
          </h3>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200">
          <p className="text-sm text-slate-500">
            Takt Time
          </p>

          <h3 className="text-3xl font-bold mt-2">
            42 sec
          </h3>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200">
          <p className="text-sm text-slate-500">
            Scrap Rate
          </p>

          <h3 className="text-3xl font-bold mt-2">
            1.8%
          </h3>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200">
          <p className="text-sm text-slate-500">
            FPY
          </p>

          <h3 className="text-3xl font-bold mt-2">
            97.2%
          </h3>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200">
          <p className="text-sm text-slate-500">
            Schedule Adherence
          </p>

          <h3 className="text-3xl font-bold mt-2">
            93%
          </h3>
        </div>

      </div>

      {/* MAIN GRID */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">

        {/* CHART */}

        <div className="xl:col-span-2 bg-white rounded-3xl shadow-xl border border-slate-200 p-6">

          <div className="flex justify-between items-center mb-6">

            <div>
              <h2 className="text-3xl font-bold">
                {selectedKPI} Deep Dive
              </h2>

              <p className="text-slate-500 mt-2">
                AI Forecast + Capacity Simulation
              </p>
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl">
              Export Executive Report
            </button>

          </div>

          <div className="bg-slate-50 rounded-3xl border border-slate-200 p-5">

            <h3 className="text-xl font-semibold mb-4">
              Dynamic Demand vs Capacity Forecast
            </h3>

            <div className="h-96">

              <ResponsiveContainer width="100%" height="100%">

                <AreaChart data={dynamicForecast}>

                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis dataKey="month" />

                  <YAxis />

                  <Tooltip />

                  <Area
                    type="monotone"
                    dataKey="forecastDemand"
                    stroke="#2563eb"
                    fill="#93c5fd"
                  />

                  <Line
                    type="monotone"
                    dataKey="optimizedCapacity"
                    stroke="#16a34a"
                    strokeWidth={4}
                  />

                </AreaChart>

              </ResponsiveContainer>

            </div>

          </div>

        </div>

        {/* RIGHT PANEL */}

        <div className="space-y-6">

          {/* SCENARIO */}

          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6">

            <h2 className="text-2xl font-bold mb-5">
              Scenario Simulator
            </h2>

            <div className="space-y-6">

              <div>
                <div className="flex justify-between mb-2">
                  <span>Demand Increase</span>
                  <span>{demandIncrease}%</span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="40"
                  value={demandIncrease}
                  onChange={(e) =>
                    setDemandIncrease(
                      Number(e.target.value)
                    )
                  }
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span>Setup Loss Reduction</span>
                  <span>{setupReduction}%</span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="30"
                  value={setupReduction}
                  onChange={(e) =>
                    setSetupReduction(
                      Number(e.target.value)
                    )
                  }
                  className="w-full"
                />
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span>Additional SMT Lines</span>
                  <span>{additionalLines}</span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="5"
                  value={additionalLines}
                  onChange={(e) =>
                    setAdditionalLines(
                      Number(e.target.value)
                    )
                  }
                  className="w-full"
                />
              </div>

            </div>

          </div>

          {/* AI */}

          <div className="bg-gradient-to-br from-blue-500 to-indigo-700 text-white rounded-3xl shadow-xl p-6">

            <h2 className="text-2xl font-bold mb-4">
              AI Recommendation Engine
            </h2>

            <ul className="space-y-3 text-sm leading-6">

              <li>
                • Predicted utilization:
                {" "}
                {utilization}%
              </li>

              <li>
                • Risk level:
                {" "}
                {riskLevel}
              </li>

              <li>
                • Add weekend shift for SMT Line 3
              </li>

              <li>
                • Reduce feeder setup by
                {" "}
                {setupReduction}%
              </li>

              <li>
                • Shift 18% load from Brazil → Chennai
              </li>

              <li>
                • Increase AOI staffing by 4 operators
              </li>

            </ul>

          </div>

          {/* BOTTLENECK */}

          <div className="bg-red-50 border border-red-200 rounded-3xl shadow-xl p-6">

            <h2 className="text-2xl font-bold text-red-600 mb-4">
              Bottleneck Intelligence
            </h2>

            <div className="space-y-3">

              <div className="flex justify-between">
                <span>Primary Constraint</span>
                <span className="font-bold">
                  SMT Line 3
                </span>
              </div>

              <div className="flex justify-between">
                <span>Overload</span>
                <span className="font-bold">
                  +18%
                </span>
              </div>

              <div className="flex justify-between">
                <span>Queue Time</span>
                <span className="font-bold">
                  4.8 hrs
                </span>
              </div>

              <div className="flex justify-between">
                <span>Delivery Risk</span>
                <span className="font-bold text-red-600">
                  HIGH
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* LOWER GRID */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* WORKCENTER */}

        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6">

          <h2 className="text-2xl font-bold mb-5">
            Smart Workcenter Heatmap
          </h2>

          <div className="space-y-5">

            {workcenters.map((wc) => (
              <div
                key={wc.name}
                className="border border-slate-200 rounded-2xl p-4"
              >

                <div className="flex justify-between mb-3">

                  <div>
                    <h3 className="font-semibold">
                      {wc.name}
                    </h3>

                    <p className="text-sm text-slate-500">
                      Downtime: {wc.downtime}
                    </p>

                    <p className="text-sm text-slate-500">
                      Throughput: {wc.throughput}
                    </p>
                  </div>

                  <div className="text-right">
                    <h3 className="font-bold">
                      {wc.utilization}%
                    </h3>

                    <p className="text-sm text-slate-500">
                      Quality: {wc.quality}
                    </p>

                    <p className="text-sm text-slate-500">
                      Feeder Loss: {wc.feederLoss}
                    </p>
                  </div>

                </div>

                <div className="w-full bg-slate-200 rounded-full h-4">

                  <div
                    className={`${wc.color} h-4 rounded-full`}
                    style={{
                      width: `${Math.min(
                        wc.utilization,
                        100
                      )}%`,
                    }}
                  />

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* FINANCIAL */}

        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6">

          <h2 className="text-2xl font-bold mb-5">
            Financial Impact
          </h2>

          <div className="space-y-5">

            <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
              <p className="text-sm text-slate-500">
                Downtime Loss
              </p>

              <h3 className="text-3xl font-bold mt-2">
                ₹{downtimeLoss.toLocaleString("en-IN")}
              </h3>
            </div>

            <div className="bg-orange-50 border border-orange-100 rounded-2xl p-5">
              <p className="text-sm text-slate-500">
                Overtime Cost
              </p>

              <h3 className="text-3xl font-bold mt-2">
                ₹{overtimeCost.toLocaleString("en-IN")}
              </h3>
            </div>

            <div className="bg-green-50 border border-green-100 rounded-2xl p-5">
              <p className="text-sm text-slate-500">
                Optimization Savings
              </p>

              <h3 className="text-3xl font-bold mt-2">
                ₹{savings.toLocaleString("en-IN")}
              </h3>
            </div>

          </div>

        </div>

        {/* SITES */}

        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6">

          <h2 className="text-2xl font-bold mb-5">
            Multi-Site Optimization
          </h2>

          <div className="space-y-4">

            {sites.map((site) => (
              <div
                key={site.site}
                className="border border-slate-200 rounded-2xl p-4"
              >

                <div className="flex justify-between items-start">

                  <div>

                    <h3 className="font-semibold">
                      {site.site}
                    </h3>

                    <p className="text-sm text-slate-500 mt-1">
                      Labor: {site.labor}
                    </p>

                    <p className="text-sm text-slate-500">
                      Logistics: {site.logistics}
                    </p>

                    <p className="text-sm text-slate-500">
                      {site.strength}
                    </p>

                  </div>

                  <div className="text-right">

                    <h3 className="text-2xl font-bold">
                      {site.utilization}
                    </h3>

                    <p className="text-xs mt-2 bg-slate-100 rounded-full px-3 py-1">
                      {site.recommendation}
                    </p>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* OPERATIONS */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

        {/* MAN HOURS */}

        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6">

          <h2 className="text-2xl font-bold mb-5">
            Man Hours Intelligence
          </h2>

          <div className="space-y-4">

            {manpowerSplit.map((item) => (
              <div
                key={item.type}
                className="border border-slate-200 rounded-2xl p-4"
              >

                <div className="flex justify-between">

                  <div>
                    <h3 className="font-semibold">
                      {item.type}
                    </h3>

                    <p className="text-sm text-slate-500">
                      Efficiency: {item.efficiency}
                    </p>
                  </div>

                  <h3 className="text-2xl font-bold">
                    {item.hours} hrs
                  </h3>

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* MACHINE HOURS */}

        <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6">

          <h2 className="text-2xl font-bold mb-5">
            Machine Hours Split
          </h2>

          <div className="space-y-5">

            {machineHours.map((machine) => (
              <div key={machine.type}>

                <div className="flex justify-between mb-2">
                  <span>{machine.type}</span>
                  <span>{machine.hours} hrs</span>
                </div>

                <div className="w-full bg-slate-200 rounded-full h-4">

                  <div
                    className={`${machine.color} h-4 rounded-full`}
                    style={{
                      width: `${machine.hours / 7}%`,
                    }}
                  />

                </div>

              </div>
            ))}

          </div>

        </div>

        {/* OEE */}

        <div className="space-y-6">

          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6">

            <h2 className="text-2xl font-bold mb-5">
              OEE Breakdown
            </h2>

            <div className="grid grid-cols-2 gap-4">

              {oeeData.map((oee) => (
                <div
                  key={oee.metric}
                  className="bg-slate-50 rounded-2xl p-5 border border-slate-200"
                >

                  <p className="text-sm text-slate-500">
                    {oee.metric}
                  </p>

                  <h3 className="text-3xl font-bold mt-2">
                    {oee.value}
                  </h3>

                </div>
              ))}

            </div>

          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6">

            <h2 className="text-2xl font-bold mb-5">
              Shift Loading
            </h2>

            <div className="space-y-4">

              {shiftLoading.map((shift) => (
                <div
                  key={shift.shift}
                  className="flex justify-between border border-slate-200 rounded-2xl p-4"
                >

                  <span>{shift.shift}</span>

                  <span className="font-bold">
                    {shift.load}
                  </span>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}