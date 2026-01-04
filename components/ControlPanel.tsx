
import React, { useRef } from 'react';
import { KOYE_FECHE_WIND_DATA, SIT_PHYSICS, THEME } from '../types';
import * as THREE from 'three';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader';

interface ControlPanelProps {
  windSpeed: number;
  setWindSpeed: (v: number) => void;
  selectedMonth: string;
  setSelectedMonth: (m: string) => void;
  onBladeLoaded: (geometry: THREE.BufferGeometry) => void;
  bladeRadius: number;
  setBladeRadius: (v: number) => void;
  towerHeight: number;
  setTowerHeight: (v: number) => void;
  bladePitch: number;
  setBladePitch: (v: number) => void;
  hasBlade: boolean;
  onOpenFoundations: () => void;
}

const SITLogo: React.FC = () => (
  <svg viewBox="0 0 100 40" className="h-10 w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M25 25L12 12M25 25V5M25 25L38 12" stroke="#02272F" strokeWidth="6" strokeLinecap="round"/>
    <path d="M8 25H42" stroke="#02272F" strokeWidth="6" strokeLinecap="round"/>
    <path d="M20 26L25 36L30 26H20Z" fill="#F15A24"/>
    <text x="50" y="32" fill="#02272F" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '28px' }}>SIT</text>
  </svg>
);

const ControlPanel: React.FC<ControlPanelProps> = ({ 
  windSpeed, 
  setWindSpeed,
  selectedMonth,
  setSelectedMonth,
  onBladeLoaded,
  bladeRadius,
  setBladeRadius,
  towerHeight,
  setTowerHeight,
  bladePitch,
  setBladePitch,
  hasBlade,
  onOpenFoundations
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Physics Math
  const vEff = windSpeed * Math.pow(towerHeight / SIT_PHYSICS.DEFAULT_TOWER_HEIGHT, SIT_PHYSICS.WIND_SHEAR_EXPONENT);
  const rotorArea = Math.PI * Math.pow(bladeRadius, 2);
  const powerWatts = 0.5 * SIT_PHYSICS.AIR_DENSITY * rotorArea * Math.pow(vEff, 3) * SIT_PHYSICS.POWER_COEFFICIENT;
  const dailyKWh = (powerWatts * 24) / 1000;

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedMonth(value);
    
    if (value === 'Annual Average') {
      setWindSpeed(2.81);
    } else if (value !== 'Custom') {
      const monthData = KOYE_FECHE_WIND_DATA.find(m => m.month === value);
      if (monthData) setWindSpeed(monthData.speed);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const contents = event.target?.result;
      if (contents instanceof ArrayBuffer) {
        const loader = new STLLoader();
        const geometry = loader.parse(contents);
        geometry.center();
        onBladeLoaded(geometry);
      }
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <div className="relative w-full md:w-96 h-auto md:h-full max-h-[50vh] md:max-h-none bg-white shadow-[20px_0_50px_rgba(2,39,47,0.05)] border-b md:border-b-0 md:border-r border-slate-200 z-20 flex flex-col transition-all duration-300 overflow-y-auto">
      {/* Header */}
      <div className="p-6 md:p-8 border-b border-slate-100 shrink-0">
        <div className="flex flex-col gap-2">
          <SITLogo />
          <div className="mt-2">
            <h1 className="text-sm font-extrabold text-[#02272F] tracking-tight leading-none uppercase">Wind Turbine Project</h1>
            <p className="text-[10px] text-[#F15A24] font-bold uppercase tracking-widest mt-1">by Group 9</p>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8 space-y-8 flex-1">
        <button 
          onClick={onOpenFoundations}
          className="w-full bg-[#02272F] text-white text-[10px] font-black uppercase tracking-[0.2em] py-3.5 rounded-xl hover:bg-[#F15A24] transition-all flex items-center justify-center gap-3 shadow-lg shadow-slate-100"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
          Engineering Research
        </button>

        {/* Configuration Section */}
        <div className="space-y-6">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Simulation Config</h2>
          
          <button
            onClick={() => fileInputRef.current?.click()}
            className={`w-full py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3 border-2 ${hasBlade ? 'bg-[#EAE4D2] border-[#8AC4C7] text-[#02272F]' : 'bg-[#F15A24] border-[#F15A24] text-white shadow-xl shadow-orange-100'}`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
            {hasBlade ? "Update STL Profile" : "Load Turbine Blade STL"}
          </button>
          <input type="file" ref={fileInputRef} onChange={handleFileChange} accept=".stl" className="hidden" />

          <div className="space-y-5">
            {/* Wind Speed */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black text-[#02272F] uppercase tracking-tighter">Velocity (V)</label>
                <span className="text-xs font-black text-[#F15A24]">{windSpeed.toFixed(2)} m/s</span>
              </div>
              <input type="range" min="0" max="15" step="0.01" value={windSpeed} onChange={(e) => { setWindSpeed(parseFloat(e.target.value)); setSelectedMonth('Custom'); }} 
                className="w-full h-1.5 bg-[#CFDFDC] rounded-lg appearance-none cursor-pointer"
                style={{ accentColor: THEME.ACCENT_ORANGE }}
              />
              <select value={selectedMonth} onChange={handleMonthChange} className="w-full bg-[#EAE4D2] border border-[#8AC4C7] text-[#02272F] text-[11px] font-bold rounded-xl p-2.5 outline-none cursor-pointer">
                <option value="Custom">Manual Profile</option>
                <option value="Annual Average">Annual Average (2.81 m/s)</option>
                {KOYE_FECHE_WIND_DATA.map((data) => (
                  <option key={data.month} value={data.month}>{data.month} Mean (7.2m)</option>
                ))}
              </select>
            </div>

            {/* Blade Radius Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black text-[#02272F] uppercase tracking-tighter">Blade Radius (R)</label>
                <span className="text-xs font-black text-[#02272F]">{bladeRadius.toFixed(1)} m</span>
              </div>
              <input type="range" min="1.0" max="10.0" step="0.1" value={bladeRadius} onChange={(e) => setBladeRadius(parseFloat(e.target.value))} className="w-full h-1.5 bg-[#CFDFDC] rounded-lg appearance-none cursor-pointer" style={{ accentColor: THEME.ACCENT_ORANGE }} />
            </div>

            {/* Tower Height Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-black text-[#02272F] uppercase tracking-tighter">Tower Height (H)</label>
                <span className="text-xs font-black text-[#02272F]">{towerHeight.toFixed(1)} m</span>
              </div>
              <input type="range" min="5.0" max="30.0" step="0.1" value={towerHeight} onChange={(e) => setTowerHeight(parseFloat(e.target.value))} className="w-full h-1.5 bg-[#CFDFDC] rounded-lg appearance-none cursor-pointer" style={{ accentColor: THEME.ACCENT_ORANGE }} />
            </div>
          </div>
        </div>

        {/* Energy Output Indicator */}
        <div className="space-y-6 pt-6 border-t border-slate-100">
          <div className="bg-[#02272F] rounded-2xl p-6 md:p-8 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:rotate-12 transition-transform">
               <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-2 text-[#F15A24]">Daily Energy Estimate</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl md:text-5xl font-black text-[#EEBE41] tracking-tighter">{dailyKWh.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
              <span className="text-sm md:text-lg font-bold text-slate-400">kWh/Day</span>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 space-y-2">
               <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-slate-500">
                  <span>Instantaneous Power</span>
                  <span className="text-white">{powerWatts.toFixed(0)} W</span>
               </div>
               <div className="flex justify-between items-center text-[9px] font-black uppercase tracking-widest text-slate-500">
                  <span>Effective Wind (v_eff)</span>
                  <span className="text-white">{vEff.toFixed(2)} m/s</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 md:p-8 text-[10px] text-slate-400 font-bold text-center border-t border-slate-50 uppercase tracking-widest shrink-0">
        Shaggar Institute of Technology
      </div>
    </div>
  );
};

export default ControlPanel;
