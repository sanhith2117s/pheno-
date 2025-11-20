import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div
      className="min-h-screen w-full bg-cover bg-center flex flex-col items-center justify-center relative overflow-y-auto"
      style={{ backgroundImage: "url('/src/assets/bg.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-emerald-900/30 to-black/60" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl text-center text-white px-6 py-32">
        
        {/* Logo */}
        <div className="flex justify-center mb-10">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center shadow-2xl">
            <span className="text-white font-bold text-4xl">P</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
            PHENOPREDICT
          </span>
        </h1>

        <h2 className="text-xl md:text-3xl font-bold mb-8 text-white/90">
          Phenotype—Genotype Intelligence for Agriculture & Life Sciences
        </h2>

        {/* Description */}
        <p className="text-base md:text-xl text-white/80 mb-16 max-w-3xl mx-auto leading-relaxed">
          Manage, visualize, and predict complex phenotype outcomes driven by genotype
          and environmental data. Built for researchers, bioinformaticians, and
          agronomists working to improve crop and genetic performance.
        </p>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-5xl mx-auto px-4">
          <div className="glass rounded-2xl p-8 backdrop-blur-md">
            <div className="text-5xl mb-4">🧬</div>
            <h3 className="font-semibold text-lg mb-2">Genotype Analysis</h3>
            <p className="text-sm text-white/70">Process & compare genetic profiles across datasets.</p>
          </div>

          <div className="glass rounded-2xl p-8 backdrop-blur-md">
            <div className="text-5xl mb-4">🌾</div>
            <h3 className="font-semibold text-lg mb-2">Phenotype Prediction</h3>
            <p className="text-sm text-white/70">AI models forecasting real-world biological traits.</p>
          </div>

          <div className="glass rounded-2xl p-8 backdrop-blur-md">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="font-semibold text-lg mb-2">Data Visualization</h3>
            <p className="text-sm text-white/70">Interactive dashboards & correlation insights.</p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <Link
            to="/signup"
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-green-400 to-cyan-400 font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all text-white shadow-lg"
          >
            Get Started Free
          </Link>

          <Link
            to="/login"
            className="px-8 py-4 rounded-xl border-2 border-white/40 hover:bg-white/10 font-semibold text-lg transition-all backdrop-blur-sm"
          >
            Sign In
          </Link>
        </div>

        {/* Footer Note */}
        <p className="mt-14 text-sm text-white/60">
          Trusted by researchers and agronomists worldwide 🌍
        </p>

      </div>
    </div>
  );
};

export default Home;
