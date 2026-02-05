export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B0F1A] via-[#0E1330] to-[#090B16] text-white">

      <nav className="sticky top-0 z-50 flex justify-between items-center px-10 py-5 
                backdrop-blur-xl bg-[#282C33]/70 border-b border-white/10">

        {/* Logo */}
        <h1 className="text-2xl font-extrabold tracking-wide select-none">
          <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            Neo
          </span>
          <span className="text-white ml-1">Cloud</span>
        </h1>

        {/* Links */}
        <div className="hidden md:flex items-center gap-10 text-gray-300">
          {["Features", "Pricing", "Contact"].map((item) => (
            <a
              key={item}
              href="#"
              className="relative group font-medium transition"
            >
              <span className="group-hover:text-white transition">
                {item}
              </span>
              {/* underline */}
              <span
                className="absolute left-0 -bottom-1 h-[2px] w-0 
                     bg-gradient-to-r from-indigo-400 to-purple-500
                     transition-all duration-300 group-hover:w-full"
              />
            </a>
          ))}

          {/* CTA */}
          <button
            className="relative px-7 py-2.5 rounded-xl font-medium text-white
                 bg-gradient-to-r from-indigo-500 to-purple-500
                 shadow-lg shadow-indigo-500/30
                 transition-all duration-300
                 hover:scale-105 hover:shadow-purple-500/40"
          >
            <span className="relative z-10">Get Started</span>

            {/* glow */}
            <span
              className="absolute inset-0 rounded-xl blur-xl opacity-0
                   bg-gradient-to-r from-indigo-500 to-purple-500
                   transition-opacity duration-300 hover:opacity-60"
            />
          </button>
        </div>
      </nav>


      <section className="text-center px-6 py-32">
        <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-8">
          Build products <br />
          <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
            faster & smarter
          </span>
        </h2>

        <p className="text-gray-400 max-w-xl mx-auto mb-12">
          The ultimate cloud platform for developers who want
          speed, scalability and beautiful workflows.
        </p>

        <div className="flex justify-center gap-6">
          <button className="px-10 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 shadow-xl hover:scale-105 transition">
            Start Free
          </button>
          <button className="px-10 py-4 rounded-xl border border-white/20 hover:bg-white/5 transition">
            Live Demo
          </button>
        </div>
      </section>

      <section className="px-10 py-24">
        <h3 className="text-3xl font-bold text-center mb-16">
          Why developers love us
        </h3>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <FeatureCard
            icon="⚡"
            title="Lightning Fast"
            desc="Deploy globally in seconds with zero configuration."
          />
          <FeatureCard
            icon="🔒"
            title="Secure by Default"
            desc="Enterprise-level security built into every layer."
          />
          <FeatureCard
            icon="📈"
            title="Auto Scaling"
            desc="Your app grows automatically as users increase."
          />
        </div>
      </section>

      <section className="px-10 py-24 bg-white/5 backdrop-blur-xl border-t border-white/10">
        <h3 className="text-3xl font-bold text-center mb-16">
          Simple Pricing
        </h3>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <PriceCard title="Starter" price="$0" />
          <PriceCard title="Pro" price="$29" highlight />
          <PriceCard title="Enterprise" price="$99" />
        </div>
      </section>

      <footer className="text-center py-10 text-gray-400 border-t border-white/10">
        © 2026 NeoCloud — Built with passion
      </footer>
    </div>
  );
}


function FeatureCard({ icon, title, desc }) {
  return (
    <div className="p-10 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-indigo-500 hover:shadow-indigo-500/20 shadow-lg transition">
      <div className="text-4xl mb-6">{icon}</div>
      <h4 className="text-xl font-semibold mb-3">{title}</h4>
      <p className="text-gray-400">{desc}</p>
    </div>
  );
}

function PriceCard({ title, price, highlight }) {
  return (
    <div
      className={`group relative p-10 rounded-3xl backdrop-blur-xl border 
      transition-all duration-300 ease-out cursor-pointer
      hover:-translate-y-2 hover:shadow-2xl
      ${highlight
          ? "border-indigo-500 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 scale-105 shadow-2xl"
          : "border-white/10 bg-white/5 hover:border-indigo-500 hover:scale-105"
        }`}
    >
      <div
        className="absolute inset-0 rounded-3xl opacity-0 blur-2xl transition-opacity duration-300 
                   group-hover:opacity-100 
                   bg-gradient-to-r from-indigo-500/20 to-purple-500/20"
      />

      <div className="relative z-10">
        <h4 className="text-xl font-semibold mb-2 text-white">
          {title}
        </h4>

        <p className="text-5xl font-extrabold mb-6 text-white">
          {price}
        </p>

        <button
          className={`w-full py-4 rounded-xl font-medium transition-all duration-300
          ${highlight
              ? "bg-gradient-to-r from-indigo-500 to-purple-500 hover:opacity-90 hover:scale-[1.02]"
              : "border border-white/20 text-white hover:bg-white/5 hover:border-indigo-500"
            }`}
        >
          Choose Plan
        </button>
      </div>
    </div>
  );
}

