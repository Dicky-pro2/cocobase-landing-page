const features = [
  {
    title: "Auth done right",
    desc: "Email/password, OAuth (Google, GitHub), 2FA, email verification — all built in.",
  },
  {
    title: "Schemaless collections",
    desc: "Create any data structure on the fly. Query with filters, sorting, and pagination.",
  },
  {
    title: "Real‑time subscriptions",
    desc: "WebSocket support keeps your app synced. Yes, the self‑hosted version includes it.",
  },
  {
    title: "Embedded admin UI",
    desc: "React dashboard bundled inside the binary. No separate frontend to deploy.",
  },
  {
    title: "File storage",
    desc: "Backblaze B2 integration. S3‑compatible, production‑ready.",
  },
  {
    title: "Single command",
    desc: "./cocobase and you're live. SQLite for dev, PostgreSQL for production.",
  },
];

const Features = () => {
  return (
    <section id="features" className="border-t border-slate-800 pt-14 mt-14">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div key={i} className="group">
            <div className="h-1 w-12 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full mb-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-xl font-semibold tracking-tight text-white mb-2">
              {f.title}
            </h3>
            <p className="text-slate-400">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;