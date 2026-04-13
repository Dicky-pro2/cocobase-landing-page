const Hero = () => {
  return (
    <section className="mb-16">
      <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white max-w-4xl leading-[1.15] mb-6">
        Open Source BaaS
        <br />
        <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
          with real‑time sync
        </span>
      </h1>

      <p className="text-xl text-slate-300 max-w-2xl mb-8">
        Cocobase gives your app a complete backend: auth, schemaless database,
        file storage, and real‑time subscriptions — all from a single Go binary
        you control.
      </p>

      <div className="bg-slate-800 inline-block px-5 py-2 rounded-full border border-slate-700 font-mono text-sm text-slate-300">
        $ ./cocobase → http://localhost:3000/_/
      </div>
    </section>
  );
};

export default Hero;