import { GitFork, ExternalLink } from "lucide-react";
//import { useGitHubStars } from "../hooks/useGitHubStars";

const OpenSourceCTA = () => {
  //const { stars, loading } = useGitHubStars("lordace-coder/coco-beta");

  return (
    <section className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-3xl p-8 my-8">
      <h3 className="text-2xl font-semibold tracking-tight text-white mb-3">
        MIT Licensed. Actually open.
      </h3>
      <p className="text-slate-300 max-w-2xl mb-6">
        No enterprise tiers, no feature gates — just a single Go binary you can
        audit, modify, and self‑host anywhere. Built with Fiber and GORM.
      </p>
      <div className="flex flex-wrap items-center gap-4">
       {/*} <a
          href="https://github.com/lordace-coder/coco-beta"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-900 px-5 py-2.5 rounded-full font-medium hover:from-amber-400 hover:to-orange-400 transition"
        >
          <Github size={18} />
          Star on GitHub
          <span className="text-slate-700 text-sm ml-1">
            {loading ? "—" : stars ?? "—"}
          </span>
        </a>*/}
        <span className="text-slate-400 text-sm flex items-center gap-1">
          <GitFork size={14} />
          PRs welcome
        </span>
      </div>
      <div className="mt-6 pt-4 border-t border-slate-700">
        <a
          href="https://github.com/lordace-coder/coco-beta/tree/main/dashboard"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-slate-500 hover:text-amber-400 transition inline-flex items-center gap-1"
        >
          Frontend source
          <ExternalLink size={10} />
        </a>
      </div>
    </section>
  );
};

export default OpenSourceCTA;