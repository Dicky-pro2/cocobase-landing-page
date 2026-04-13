import { useState } from "react";
import { Cloud, Menu, X } from "lucide-react";
import logo from "../assets/logo.svg";
// import { useGitHubStars } from "../hooks/useGitHubStars";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  // const { stars, loading } = useGitHubStars("lordace-coder/coco-beta");
  
  // Placeholder for now until you uncomment the hook
  const stars = null;
  const loading = false;

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Docs", href: "https://docs.cocobase.buzz" },
  ];

  return (
    <nav className="relative flex items-center justify-between py-6 border-b border-slate-800 mb-12">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <img
          src={logo}
          alt="Cocobase logo"
          className="h-12 w-22 rounded-lg bg-slate-900 object-contain"
        />
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="text-slate-300 hover:text-white font-medium text-sm transition"
          >
            {link.name}
          </a>
        ))}

        {/* GitHub Star Button - Desktop */}
        {/*<a
          href="https://github.com/lordace-coder/coco-beta"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-slate-800 border border-slate-700 px-3 py-1.5 rounded-full text-sm font-mono text-slate-200 hover:border-slate-600 hover:bg-slate-700 transition"
        >
          <Github size={16} />
          <Star size={14} fill="#f59e0b" stroke="#f59e0b" />
          <span>Star</span>
          <span className="text-slate-400 ml-1 min-w-[2ch]">
            {loading ? "—" : stars ?? "—"}
          </span>
        </a>*/}

        {/* Cloud Link - Desktop */}
        <a
          href="https://cocobase.buzz"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-900 px-4 py-1.5 rounded-full text-sm font-medium hover:from-amber-400 hover:to-orange-400 transition"
        >
          <Cloud size={14} />
          Cloud
        </a>
      </div>

      {/* Mobile Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden p-2 text-slate-300 hover:text-white transition"
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-2 md:hidden z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
            {/* Mobile Nav Links */}
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="border-t border-slate-800 my-3" />

            {/* Mobile GitHub Button */}
            {/*<a
              href="https://github.com/lordace-coder/coco-beta"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-slate-800 border border-slate-700 px-4 py-3 rounded-full text-sm font-mono text-slate-200 hover:bg-slate-700 transition mb-3"
            >
              <Github size={16} />
              <Star size={14} fill="#f59e0b" stroke="#f59e0b" />
              <span>Star on GitHub</span>
              <span className="text-slate-400 ml-1">
                {loading ? "—" : stars ?? "—"}
              </span>
            </a>*/}

            {/* Mobile Cloud Button */}
            <a
              href="https://cocobase.buzz"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-amber-500 to-orange-500 text-slate-900 px-4 py-3 rounded-full text-sm font-medium hover:from-amber-400 hover:to-orange-400 transition"
            >
              <Cloud size={14} />
              Cloud Hosted Version
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;