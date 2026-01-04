
import React from 'react';
import { THEME } from '../types';

interface ScientificFoundationsProps {
  onBack: () => void;
}

const SITLogo: React.FC = () => (
  <svg viewBox="0 0 100 40" className="h-10 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Radiating Arms meeting at center base */}
    <path d="M25 25L12 12M25 25V5M25 25L38 12" stroke="#02272F" strokeWidth="6" strokeLinecap="round"/>
    {/* Horizontal Base Bar */}
    <path d="M8 25H42" stroke="#02272F" strokeWidth="6" strokeLinecap="round"/>
    {/* Orange Triangle Flare */}
    <path d="M20 26L25 36L30 26H20Z" fill="#F15A24"/>
    {/* Text */}
    <text x="50" y="32" fill="#02272F" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '28px' }}>SIT</text>
  </svg>
);

const ScientificFoundations: React.FC<ScientificFoundationsProps> = ({ onBack }) => {
  return (
    <div className="h-screen w-screen overflow-y-auto bg-[#CFDFDC] text-[#02272F] selection:bg-orange-100 font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-[#8AC4C7] z-50 px-4 md:px-8 py-5 flex justify-between items-center">
        <div className="flex items-center gap-3 md:gap-4">
          <SITLogo />
          <div className="hidden sm:block">
            <span className="block font-black tracking-tighter text-[#02272F] uppercase text-[10px] md:text-xs">Engineering Research Portal</span>
            <span className="block text-[8px] md:text-[10px] text-[#F15A24] font-bold uppercase tracking-widest leading-none">Design Methodology</span>
          </div>
        </div>
        <button 
          onClick={onBack}
          className="group px-4 md:px-6 py-2 md:py-3 rounded-full bg-[#02272F] text-white text-[8px] md:text-[10px] font-black uppercase tracking-widest hover:bg-[#F15A24] transition-all flex items-center gap-2 md:gap-3 shadow-lg"
        >
          <svg className="w-3 h-3 md:w-4 md:h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          <span className="hidden sm:inline">Back to Simulation</span>
          <span className="sm:hidden">Back</span>
        </button>
      </nav>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-12 md:py-20">
        
        {/* Main Header */}
        <header className="mb-16 md:mb-24 border-b-4 border-[#F15A24] pb-8 md:pb-12 bg-white/40 p-8 rounded-3xl backdrop-blur-sm">
          <p className="text-[9px] md:text-[11px] font-black text-[#F15A24] uppercase tracking-[0.3em] md:tracking-[0.4em] mb-4">Shaggar Institute of Technology</p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-[#02272F] mb-6 md:mb-8 tracking-tight leading-tight uppercase">
            Engineering Methodology & <br/>Design Analysis
          </h1>
          <p className="text-lg md:text-xl font-medium text-slate-600 max-w-3xl leading-relaxed">
            Atmospheric, Aerodynamic, and Energy Feasibility of a Wind Micro-Grid at Shaggar Institute of Technology (SIT)
          </p>
        </header>

        {/* Phase 1 */}
        <section className="mb-20 md:mb-32">
          <div className="flex items-center gap-4 mb-8">
            <span className="px-3 py-1 bg-[#F15A24] text-white text-[10px] font-black uppercase tracking-widest rounded">Phase 1</span>
            <h2 className="text-xl md:text-2xl font-black text-[#02272F] uppercase tracking-tight">Atmospheric Modeling & Structural Sizing</h2>
          </div>
          <p className="text-sm font-bold text-[#02272F]/60 uppercase tracking-widest mb-10">Focus: High-altitude air physics and geometric energy compensation</p>

          <div className="grid gap-12">
            <div className="bg-white/80 rounded-[2rem] p-8 md:p-12 border border-[#8AC4C7]/30 shadow-sm backdrop-blur-md">
              <h3 className="text-lg font-black text-[#02272F] mb-6">1.1 Site Atmospheric Conditions & Air Density Penalty</h3>
              <div className="grid lg:grid-cols-2 gap-10">
                <div className="space-y-4 text-sm text-[#02272F]/80 leading-relaxed">
                  <p>
                    SIT, located in Koye Feche, Addis Ababa, lies at an elevation of <span className="font-bold text-[#F15A24]">2,355 meters</span> above sea level. At this altitude, atmospheric pressure and air density are significantly reduced compared to standard sea-level conditions.
                  </p>
                  <p>
                    To quantify this effect, the barometric formula was used:
                  </p>
                  <div className="bg-white p-6 rounded-xl border border-[#8AC4C7] text-center font-serif text-lg md:text-xl italic">
                    ρ = ρ₀ · e <sup>(-g · M · h / R · T)</sup>
                  </div>
                </div>
                <div className="bg-white p-8 rounded-2xl border border-[#8AC4C7] shadow-sm">
                  <p className="text-[10px] font-black text-[#8AC4C7] uppercase mb-4 tracking-widest">Calculated Results</p>
                  <div className="space-y-4">
                    <div className="flex justify-between items-end border-b border-slate-100 pb-2">
                      <span className="text-xs font-bold text-slate-500">Site Air Density (ρ)</span>
                      <span className="text-xl font-black text-[#F15A24]">0.96 kg/m³</span>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="text-xs font-bold text-slate-500">Density Reduction</span>
                      <span className="text-xl font-black text-[#02272F]">21.6%</span>
                    </div>
                    <p className="text-[10px] text-slate-400 italic mt-2 leading-tight">
                      *Compared to sea-level (1.225 kg/m³). This loss strongly influenced all design decisions.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-[#02272F] text-white rounded-[2rem] p-10 shadow-xl">
                <h3 className="text-lg font-black mb-6 uppercase tracking-tight text-[#F15A24]">1.2 Geometric Compensation</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-8">
                  Wind power follows the relationship <span className="text-white font-bold italic">P ∝ ρ · A · V³</span>. To compensate for reduced density, the rotor radius was strategically scaled.
                </p>
                <div className="space-y-6">
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <p className="text-[10px] font-black text-[#8AC4C7] uppercase tracking-widest mb-2">Selected Radius (R)</p>
                    <p className="text-3xl font-black">3.6 m <span className="text-slate-500 text-lg">/ D = 7.2 m</span></p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                    <p className="text-[10px] font-black text-[#8AC4C7] uppercase tracking-widest mb-2">Swept Area (A)</p>
                    <p className="text-3xl font-black">40.71 m²</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[2rem] p-10 border-2 border-[#8AC4C7] flex flex-col justify-between shadow-sm">
                <div>
                  <h3 className="text-lg font-black text-[#02272F] mb-6 uppercase tracking-tight">1.3 Vertical Siting Logic</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-500 uppercase">Hub Height (H)</span>
                      <span className="font-black text-[#02272F]">7.2 m</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-500 uppercase">Total Tip Height</span>
                      <span className="font-black text-[#02272F]">10.8 m</span>
                    </div>
                    <div className="flex justify-between items-center py-3">
                      <span className="text-xs font-bold text-slate-500 uppercase">Ground Clearance</span>
                      <span className="font-black text-[#F15A24]">3.6 m</span>
                    </div>
                  </div>
                </div>
                <div className="mt-8 p-4 bg-[#CFDFDC]/30 rounded-xl text-[11px] text-[#02272F] font-medium leading-relaxed border border-[#8AC4C7]">
                  Establishes a 1:1 ratio between hub height and diameter for optimal structural stiffness and reduced bending moments.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Phase 2 */}
        <section className="mb-20 md:mb-32">
          <div className="flex items-center gap-4 mb-8">
            <span className="px-3 py-1 bg-[#EEBE41] text-[#02272F] text-[10px] font-black uppercase tracking-widest rounded">Phase 2</span>
            <h2 className="text-xl md:text-2xl font-black text-[#02272F] uppercase tracking-tight">Aerodynamic Optimization & BEM Theory</h2>
          </div>
          <p className="text-sm font-bold text-[#02272F]/60 uppercase tracking-widest mb-10">Focus: Low-Reynolds aerodynamics and blade efficiency</p>

          <div className="space-y-12">
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="p-8 bg-white/80 rounded-[2rem] border border-[#8AC4C7] shadow-sm">
                  <h3 className="text-lg font-black text-[#02272F] mb-4">2.1 Airfoil Selection</h3>
                  <p className="text-sm text-[#02272F]/80 leading-relaxed">
                    The turbine blades use the <span className="font-bold text-[#F15A24]">NACA 4412 airfoil</span>, optimized for high camber (4%) and strong lift at the typical Reynolds numbers (<span className="italic">Re ≈ 3 × 10⁵</span>) found at high altitudes.
                  </p>
                </div>
                <div className="p-8 border-2 border-[#EEBE41] rounded-[2rem] bg-white shadow-sm">
                  <h3 className="text-lg font-black text-[#02272F] mb-4">2.4 Efficiency Validation</h3>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-black text-[#F15A24]">0.45</span>
                    <span className="text-xs font-bold text-[#02272F] uppercase tracking-widest">Power Coefficient (Cp)</span>
                  </div>
                  <p className="text-xs text-[#02272F]/60 font-medium leading-relaxed">
                    Corresponds to ~75% of the Betz limit (0.593), exceptionally high for small-scale low-wind operations.
                  </p>
                </div>
              </div>

              <div className="bg-[#02272F] text-white rounded-[2rem] p-10 shadow-2xl relative overflow-hidden">
                <h3 className="text-lg font-black mb-8 uppercase tracking-widest text-[#F15A24]">2.2 BEM Theory Framework</h3>
                <div className="space-y-6">
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10 font-mono text-[11px] leading-relaxed">
                    <p className="text-[#8AC4C7] mb-2">// Inflow Angle Equation</p>
                    <p>tan(φ) = [ (1 - a) V ] / [ (1 + a') ωr ]</p>
                  </div>
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10 font-mono text-[11px] leading-relaxed">
                    <p className="text-[#8AC4C7] mb-2">// Thrust & Torque (dT/dQ)</p>
                    <p>dT = 4πrρV² a(1 - a) dr</p>
                    <p>dQ = 4πr³ρVω a'(1 - a) dr</p>
                  </div>
                  <p className="text-[10px] text-slate-500 leading-relaxed italic">
                    Analysis conducted via QBlade, dividing the blade into infinitesimal segments to solve for axial and angular induction factors.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2rem] p-8 md:p-12 border border-[#8AC4C7] shadow-sm">
              <h3 className="text-lg font-black text-[#02272F] mb-8">2.3 Radial Wash-Out (Twist) & Chord Optimization</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-[#8AC4C7]">
                      <th className="py-4 text-[10px] font-black text-[#8AC4C7] uppercase tracking-widest">Blade Section</th>
                      <th className="py-4 text-[10px] font-black text-[#8AC4C7] uppercase tracking-widest">Twist Angle</th>
                      <th className="py-4 text-[10px] font-black text-[#8AC4C7] uppercase tracking-widest">Engineering Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b border-slate-50">
                      <td className="py-5 font-black text-[#02272F]">Root</td>
                      <td className="py-5 font-mono text-[#F15A24] font-bold">29.2°</td>
                      <td className="py-5 text-slate-500 font-medium">High starting torque at ~2.0 m/s</td>
                    </tr>
                    <tr>
                      <td className="py-5 font-black text-[#02272F]">Tip</td>
                      <td className="py-5 font-mono text-[#F15A24] font-bold">2.3°</td>
                      <td className="py-5 text-slate-500 font-medium">Drag minimization at high tangential velocity</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Phase 3 */}
        <section className="mb-20 md:mb-32">
          <div className="flex items-center gap-4 mb-8">
            <span className="px-3 py-1 bg-[#8AC4C7] text-white text-[10px] font-black uppercase tracking-widest rounded">Phase 3</span>
            <h2 className="text-xl md:text-2xl font-black text-[#02272F] uppercase tracking-tight">Energy Yield, Load Audit & Strategic Case</h2>
          </div>
          <p className="text-sm font-bold text-[#02272F]/60 uppercase tracking-widest mb-10">Focus: Practical feasibility and campus impact</p>

          <div className="grid gap-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-[#F15A24] text-white rounded-[2rem] p-10 shadow-lg">
                <h3 className="text-lg font-black mb-6 uppercase tracking-widest">3.1 Wind Resource Adjustment</h3>
                <p className="text-sm text-orange-100 leading-relaxed mb-6">
                  Estimated average wind speed at <span className="font-bold text-white">7.2 m hub height</span> using the power-law wind shear model (α = 0.14).
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-black">2.81</span>
                  <span className="text-lg font-bold text-orange-200 uppercase tracking-widest">m/s (V_avg)</span>
                </div>
              </div>
              <div className="bg-white rounded-[2rem] p-10 border border-[#8AC4C7] shadow-sm">
                <h3 className="text-lg font-black text-[#02272F] mb-6 uppercase tracking-widest">3.2 Energy Yield Outputs</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-slate-200">
                    <span className="text-[10px] font-black text-[#8AC4C7] uppercase">Avg Daily Yield</span>
                    <span className="text-xl font-black text-[#02272F]">5.51 kWh</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-slate-200">
                    <span className="text-[10px] font-black text-[#8AC4C7] uppercase">Peak (November)</span>
                    <span className="text-xl font-black text-[#02272F]">9.85 kWh</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-[10px] font-black text-[#8AC4C7] uppercase">Annual Yield</span>
                    <span className="text-xl font-black text-[#F15A24]">~5,100 kWh</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-md border border-[#8AC4C7] rounded-[2rem] p-8 md:p-12 overflow-hidden shadow-sm">
              <h3 className="text-lg font-black text-[#02272F] mb-8">3.3 Campus Energy Demand Audit (250 Students)</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse bg-white/50 rounded-2xl overflow-hidden shadow-sm">
                  <thead>
                    <tr className="border-b-2 border-[#8AC4C7]">
                      <th className="px-6 py-4 text-[10px] font-black text-[#02272F] uppercase tracking-widest">Sector Description</th>
                      <th className="px-6 py-4 text-[10px] font-black text-[#02272F] uppercase tracking-widest text-right">Daily Energy (kWh)</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr className="border-b border-[#8AC4C7]/20">
                      <td className="px-6 py-4 font-bold text-[#02272F]/80">Dormitory Lighting</td>
                      <td className="px-6 py-4 text-right font-mono font-bold">15.0</td>
                    </tr>
                    <tr className="border-b border-[#8AC4C7]/20">
                      <td className="px-6 py-4 font-bold text-[#02272F]/80">Mobile Device Charging</td>
                      <td className="px-6 py-4 text-right font-mono font-bold">5.0</td>
                    </tr>
                    <tr className="border-b border-[#8AC4C7]/20">
                      <td className="px-6 py-4 font-bold text-[#02272F]/80">Student Computing</td>
                      <td className="px-6 py-4 text-right font-mono font-bold">37.5</td>
                    </tr>
                    <tr className="border-b border-[#8AC4C7]/20">
                      <td className="px-6 py-4 font-bold text-[#02272F]/80">Entertainment & Network</td>
                      <td className="px-6 py-4 text-right font-mono font-bold">9.6</td>
                    </tr>
                    <tr className="border-b border-[#8AC4C7]/20">
                      <td className="px-6 py-4 font-bold text-[#02272F]/80">Library Facilities</td>
                      <td className="px-6 py-4 text-right font-mono font-bold">25.0</td>
                    </tr>
                    <tr className="bg-[#02272F] text-white">
                      <td className="px-6 py-6 font-black uppercase tracking-widest text-[#F15A24]">Total Demand</td>
                      <td className="px-6 py-6 text-right font-black text-2xl tracking-tighter">92.1 kWh/day</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-[#02272F] text-white rounded-[2rem] p-10 md:p-14 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform">
                <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl md:text-2xl font-black mb-6 uppercase tracking-widest text-[#F15A24]">3.4 Strategic Recommendation: The Case for Use</h3>
              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center font-black text-[#F15A24] border border-[#F15A24]/30">1</div>
                    <p className="text-sm font-bold">Turbine fully powers WiFi and security lighting.</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center font-black text-[#F15A24] border border-[#F15A24]/30">17</div>
                    <p className="text-sm font-bold">Turbines satisfy 100% of daily campus demand.</p>
                  </div>
                </div>
                <p className="text-sm text-slate-400 font-medium leading-relaxed italic">
                  "The primary return on investment is educational continuity—ensuring uninterrupted learning, research access, and safety during grid outages."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="mb-20 md:mb-32">
          <div className="bg-white border-4 border-[#02272F] rounded-[2rem] md:rounded-[4rem] p-8 md:p-16 relative overflow-hidden text-center shadow-2xl">
            <h3 className="text-[10px] md:text-xs font-black text-[#F15A24] uppercase tracking-[0.5em] md:tracking-[0.8em] mb-8 md:mb-12">Final Engineering Verdict</h3>
            <p className="text-2xl md:text-4xl lg:text-5xl font-black text-[#02272F] mb-6 md:mb-8 tracking-tight uppercase leading-none">
              Energy Sovereignty Through <br/>
              Localized Generation
            </p>
            <p className="text-base md:text-xl italic text-slate-600 leading-relaxed max-w-3xl mx-auto">
              This study demonstrates that small-scale wind energy at SIT is <span className="text-[#F15A24] font-black not-italic underline decoration-[#8AC4C7] decoration-4">mathematically, physically, and strategically viable</span>. Through localized renewable generation, the campus can transition from a passive consumer to a resilient micro-generator.
            </p>
          </div>
        </section>

        {/* Simple Footer */}
        <footer className="mt-20 md:mt-40 pt-12 border-t-2 border-[#8AC4C7]/30">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-[10px] font-black text-[#02272F]/60 uppercase tracking-widest">
              Data Sourced: NMA & SIT Engineering Faculty
            </div>
            <div className="flex gap-8 text-[10px] font-black text-[#8AC4C7] uppercase tracking-[0.2em]">
              <span>Group 9 Research</span>
              <span>© 2025</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default ScientificFoundations;
