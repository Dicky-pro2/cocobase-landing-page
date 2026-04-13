const Footer = () => {
  return (
    <footer className="border-t border-slate-800 py-8 mt-16 text-sm text-slate-500">
      <div className="flex flex-wrap justify-between items-center">
        <div>© {new Date().getFullYear()} Cocobase · MIT License</div>
        <div className="flex gap-6">
          <a
            href="https://docs.cocobase.buzz"
            className="hover:text-amber-400 transition"
          >
            Docs
          </a>
          <a
            href="https://github.com/lordace-coder/coco-beta"
            className="hover:text-amber-400 transition"
          >
            GitHub
          </a>
          <a
            href="https://github.com/lordace-coder/coco-beta/tree/main/dashboard"
            className="text-slate-600 hover:text-amber-400 transition text-xs"
          >
            Frontend source
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;