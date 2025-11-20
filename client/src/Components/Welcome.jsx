import React from "react";

const Welcome = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center flex items-center justify-center relative"
      style={{ backgroundImage: "url('/src/assets/bg.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-teal-900/40 to-black/60" />
      
      {/* Welcome Content */}
      <div className="relative z-10 max-w-5xl px-6 py-20">
        {/* Welcome Header */}
        <div className="text-center text-white mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-cyan-400 flex items-center justify-center shadow-2xl animate-pulse">
              <span className="text-white font-bold text-3xl">✓</span>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Welcome Back, <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">{user?.name || "Researcher"}</span>! 🎉
          </h1>
          
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
            You're now logged into PHENOPREDICT. Access your experiments, analyze 
            phenotype—genotype relationships, and collaborate with your team.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="glass rounded-2xl p-8 backdrop-blur-md hover:scale-105 transition-transform cursor-pointer">
            <div className="text-5xl mb-4">🧪</div>
            <h3 className="text-white font-bold text-xl mb-2">My Experiments</h3>
            <p className="text-white/70 text-sm mb-4">Manage and track your active research projects</p>
            <div className="text-cyan-400 font-semibold text-lg">12 Active</div>
          </div>

          <div className="glass rounded-2xl p-8 backdrop-blur-md hover:scale-105 transition-transform cursor-pointer">
            <div className="text-5xl mb-4">📈</div>
            <h3 className="text-white font-bold text-xl mb-2">Data Analysis</h3>
            <p className="text-white/70 text-sm mb-4">Visualize and interpret your results</p>
            <div className="text-green-400 font-semibold text-lg">View Reports</div>
          </div>

          <div className="glass rounded-2xl p-8 backdrop-blur-md hover:scale-105 transition-transform cursor-pointer">
            <div className="text-5xl mb-4">👥</div>
            <h3 className="text-white font-bold text-xl mb-2">Team Collaboration</h3>
            <p className="text-white/70 text-sm mb-4">Work together with your research team</p>
            <div className="text-yellow-400 font-semibold text-lg">5 Members</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass rounded-2xl p-8 backdrop-blur-md">
          <h2 className="text-white font-bold text-2xl mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <button className="px-6 py-4 rounded-xl bg-gradient-to-r from-green-400 to-cyan-400 text-white font-semibold hover:shadow-xl transition-all">
              New Experiment
            </button>
            <button className="px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition-all">
              Upload Data
            </button>
            <button className="px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition-all">
              View Analytics
            </button>
            <button className="px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white font-semibold hover:bg-white/20 transition-all">
              Settings
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-6 text-center">
          <p className="text-white/60 text-sm">
            Last login: {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Welcome;