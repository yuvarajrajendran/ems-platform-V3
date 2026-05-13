export default function SiteComparison() {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-semibold mb-4">
        Site Comparison
      </h2>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            <th className="text-left py-2">Site</th>
            <th>OEE</th>
            <th>Cost</th>
          </tr>
        </thead>

        <tbody>
          <tr className="border-b">
            <td>Chennai</td>
            <td>82%</td>
            <td>₹120</td>
          </tr>

          <tr className="border-b">
            <td>Brazil</td>
            <td>76%</td>
            <td>₹140</td>
          </tr>

          <tr>
            <td>China</td>
            <td>88%</td>
            <td>₹110</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}