const ComparisonTable = () => {
  return (
    <section className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 my-12">
      <h2 className="text-2xl font-semibold tracking-tight text-white mb-6">
        Self‑hosted vs{" "}
        <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
          Cloud
        </span>
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-700">
              <th className="text-left py-3 pr-4 font-semibold text-slate-300">Feature</th>
              <th className="text-left py-3 pr-4 font-semibold text-slate-300">
                Self‑hosted
              </th>
              <th className="text-left py-3 font-semibold text-slate-300">Cloud</th>
            </tr>
          </thead>
          <tbody className="text-slate-300">
            <tr className="border-b border-slate-800">
              <td className="py-3">Hosting</td>
              <td className="py-3">Your server</td>
              <td className="py-3">Managed, 200+ edge nodes</td>
            </tr>
            <tr className="border-b border-slate-800">
              <td className="py-3">Database</td>
              <td className="py-3">PostgreSQL / SQLite</td>
              <td className="py-3">Managed, auto‑scaling</td>
            </tr>
            <tr className="border-b border-slate-800">
              <td className="py-3">Auth providers</td>
              <td className="py-3">Email, Google, GitHub, 2FA</td>
              <td className="py-3">All + more providers</td>
            </tr>
            <tr className="border-b border-slate-800">
              <td className="py-3">File storage</td>
              <td className="py-3">Backblaze B2</td>
              <td className="py-3">Built‑in CDN, 145GB+ free</td>
            </tr>
            <tr className="border-b border-slate-800">
              <td className="py-3">Real‑time</td>
              <td className="py-3">
                <span className="bg-amber-500/20 text-amber-400 px-2 py-1 rounded-full text-xs font-medium border border-amber-500/30">
                  Included
                </span>
              </td>
              <td className="py-3">
                <span className="bg-amber-500/20 text-amber-400 px-2 py-1 rounded-full text-xs font-medium border border-amber-500/30">
                  Included
                </span>
              </td>
            </tr>
            <tr>
              <td className="py-3">Cloud functions</td>
              <td className="py-3 text-slate-500">—</td>
              <td className="py-3">Serverless + email/queue</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500 mt-4">
        * Self‑hosted version includes real‑time WebSocket subscriptions
      </p>
    </section>
  );
};

export default ComparisonTable;