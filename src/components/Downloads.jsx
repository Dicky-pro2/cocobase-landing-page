import { Apple, Terminal, Monitor } from "lucide-react";

const Downloads = () => {
  const downloads = [
    { name: "macOS", icon: Apple, href: "#" },
    { name: "Linux", icon: Terminal, href: "#" },
    { name: "Windows", icon: Monitor, href: "#" },
  ];

  return (
    <section className="my-12">
      <h2 className="text-sm font-mono text-amber-500 uppercase tracking-wider mb-4">
        Download
      </h2>
      <div className="flex flex-wrap gap-4">
        {downloads.map((os) => (
          <a
            key={os.name}
            href={os.href}
            className="flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-xl px-6 py-3 font-mono font-medium text-white hover:border-amber-500/50 hover:bg-slate-700 transition-all"
          >
            <os.icon size={18} className="text-amber-500" />
            {os.name}
          </a>
        ))}
      </div>
      <p className="text-sm text-slate-400 mt-3">
        Single binary · Zero dependencies · Offline-first
      </p>
    </section>
  );
};

export default Downloads;