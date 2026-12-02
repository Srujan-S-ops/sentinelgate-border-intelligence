"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ScanFace, Fingerprint, FileSearch, Database, ShieldAlert, ShieldCheck,
  AlertTriangle, BrainCircuit, Activity, HeartHandshake, User, CheckCircle2,
  Lock, Globe, AlertCircle, RefreshCw, Layers
} from "lucide-react";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis 
} from 'recharts';

// Types
type ProcessingState = "IDLE" | "CAPTURING" | "VERIFYING" | "AI_FLAGGING" | "DECISION";
type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "HUMANITARIAN";

export default function DBMDashboard() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [processingState, setProcessingState] = useState<ProcessingState>("IDLE");
  const [currentTraveler, setCurrentTraveler] = useState<any>(null);
  
  // Simulation logs
  const [logs, setLogs] = useState<{time: string, msg: string, type: 'info'|'warning'|'error'|'success'}[]>([]);

  const addLog = (msg: string, type: 'info'|'warning'|'error'|'success' = 'info') => {
    setLogs(prev => [{ time: new Date().toLocaleTimeString(), msg, type }, ...prev].slice(0, 10));
  };

  // 1. DATA CAPTURE
  const simulateCapture = (type: "NORMAL" | "ASYLUM" | "THREAT") => {
    setProcessingState("CAPTURING");
    setActiveTab(0);
    setLogs([]);
    addLog(`Initiating Data Capture (${type})...`, "info");
    
    setTimeout(() => {
      let t;
      if (type === "NORMAL") {
        addLog("Biometrics & Passport Scanned successfully.", "success");
        t = { name: "Sarah Jenkins", id: "P892341", origin: "Canada", isAsylum: false, watchlist: false, docValid: true };
      } else if (type === "ASYLUM") {
        addLog("No documentation detected. High stress biometrics.", "warning");
        t = { name: "Unknown (Temp-ID-772)", id: "N/A", origin: "Syria", isAsylum: true, watchlist: false, docValid: false };
      } else {
        addLog("Interpol Watchlist Match Detected on Biometrics!", "error");
        t = { name: "Viktor Petrov", id: "W112399", origin: "Russia", isAsylum: false, watchlist: true, docValid: true };
      }
      setCurrentTraveler(t);
      verifyRules(t);
    }, 1500);
  };

  // 3. RULE VERIFICATION
  const verifyRules = (t: any) => {
    setProcessingState("VERIFYING");
    setActiveTab(1);
    addLog("Connecting to Real-Time Interoperable Database...", "info");
    
    setTimeout(() => {
      addLog("Database sync complete. Verifying rules...", "success");
      if (!t.docValid && !t.isAsylum) {
        addLog("Document validation failed.", "error");
      } else if (t.docValid) {
        addLog("Passport & Visa validated against external databases.", "success");
      }
      
      runAIFlagging(t);
    }, 1500);
  };

  // 4. AI FLAGGING
  const runAIFlagging = (t: any) => {
    setProcessingState("AI_FLAGGING");
    setActiveTab(2);
    addLog("Initializing AI Risk Flagging Module...", "info");
    
    setTimeout(() => {
      let score = 15;
      if (t.isAsylum) score = 40;
      if (t.watchlist) score = 95;
      
      addLog(`AI Analysis complete. Risk Score generated: ${score}%`, score > 70 ? "error" : "success");
      makeDecision(t, score);
    }, 2000);
  };

  // 5. FINAL DECISION & ASYLUM
  const makeDecision = (t: any, score: number) => {
    setProcessingState("DECISION");
    setActiveTab(3);

    let riskLevel: RiskLevel = "LOW";
    if (t.isAsylum) riskLevel = "HUMANITARIAN";
    else if (score > 70) riskLevel = "HIGH";
    else if (score > 30) riskLevel = "MEDIUM";

    setTimeout(() => {
      if (riskLevel === "HUMANITARIAN") {
        addLog("Routing to Asylum & Humanitarian Module.", "warning");
        addLog("Temporary Digital ID created. Contacting UNHCR.", "info");
      } else if (riskLevel === "HIGH") {
        addLog("SECURITY ALERT: Border Officers Dispatched.", "error");
      } else if (riskLevel === "MEDIUM") {
        addLog("Secondary screening required.", "warning");
      } else {
        addLog("Green Light. Fast Clearance Approved.", "success");
      }
      
      setCurrentTraveler({ ...t, score, riskLevel });
      setProcessingState("IDLE");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/30 overflow-hidden relative flex flex-col">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 translate-y-1/2" />

      {/* Header */}
      <header className="relative z-10 glass-panel mx-6 mt-6 p-4 rounded-2xl flex items-center justify-between border-slate-700/50">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-br from-indigo-500 to-emerald-500 rounded-xl shadow-lg border border-white/10">
            <Globe className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Digital Border Management
            </h1>
            <p className="text-xs text-slate-400 tracking-widest uppercase mt-1">Architecture Flow Simulator</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={() => simulateCapture("NORMAL")}
            disabled={processingState !== "IDLE"}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all disabled:opacity-50"
          >
            <ScanFace className="w-4 h-4 text-emerald-400" /> Standard Entry
          </button>
          <button 
            onClick={() => simulateCapture("ASYLUM")}
            disabled={processingState !== "IDLE"}
            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all disabled:opacity-50"
          >
            <HeartHandshake className="w-4 h-4 text-purple-400" /> Asylum Seeker
          </button>
          <button 
            onClick={() => simulateCapture("THREAT")}
            disabled={processingState !== "IDLE"}
            className="flex items-center gap-2 bg-rose-600/80 hover:bg-rose-600 border border-rose-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all shadow-[0_0_15px_rgba(225,29,72,0.4)] disabled:opacity-50"
          >
            <ShieldAlert className="w-4 h-4" /> Inject Threat
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 p-6 grid grid-cols-12 gap-6 relative z-10 h-full max-h-fit">
        
        {/* LEFT PANEL: Architecture Flow Visualization */}
        <div className="col-span-12 xl:col-span-8 flex flex-col gap-6">
          <div className="glass-panel p-6 rounded-2xl flex-1 flex flex-col relative overflow-hidden">
            <h2 className="text-lg font-bold text-white mb-8 flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-400" /> System Architecture Layers
            </h2>

            {/* Path Drawing Background */}
            <div className="absolute left-[38px] top-[100px] bottom-10 w-0.5 bg-slate-800 z-0">
              {processingState !== "IDLE" && (
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${(activeTab / 3) * 100}%` }}
                  transition={{ duration: 1 }}
                  className="w-full bg-gradient-to-b from-blue-500 to-emerald-500"
                />
              )}
            </div>

            <div className="space-y-6 relative z-10 flex-1">
              
              {/* Layer 1: Capture  */}
              <LayerStep 
                isActive={activeTab >= 0} 
                isProcessing={processingState === "CAPTURING"}
                icon={<ScanFace className="w-5 h-5" />} 
                title="1. Data Capture Layer"
                desc="Passports, Visas, and Biometric Scans (Faces/Fingerprints)."
              />

              {/* Layer 2: Real-time DB & Engine */}
              <LayerStep 
                isActive={activeTab >= 1} 
                isProcessing={processingState === "VERIFYING"}
                icon={<Database className="w-5 h-5" />} 
                title="2 & 3. DBM Interpol DBs + Rule Engine"
                desc="Immigration logs, Watchlists, Document Authenticity checks."
              />

              {/* Layer 4: AI Risk */}
              <LayerStep 
                isActive={activeTab >= 2} 
                isProcessing={processingState === "AI_FLAGGING"}
                icon={<BrainCircuit className="w-5 h-5" />} 
                title="4. AI Risk Flagging Module"
                desc="Analyzes Suspicious Travel Patterns and Biometrics to generate a Risk Score."
              />

              {/* Layer 5: Decision/Asylum */}
              <LayerStep 
                isActive={activeTab >= 3} 
                isProcessing={processingState === "DECISION"}
                icon={<CheckCircle2 className="w-5 h-5" />} 
                title="5. Final Decision & Asylum Routing"
                desc="Clearance, Officer Review, Security Action, or Humanitarian Aid Assignment."
              />

            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Live Processing UI */}
        <div className="col-span-12 xl:col-span-4 flex flex-col gap-6">
          
          {/* Active Traveler Details */}
          <div className="glass-panel p-6 rounded-2xl flex-none border border-slate-700/50">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
              <User className="w-4 h-4" /> Live Traveler Profile
            </h3>
            
            <AnimatePresence mode="wait">
              {currentTraveler ? (
                <motion.div 
                  key="has-traveler"
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800">
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-500 text-xs font-semibold">Name</span>
                      <span className="text-white text-sm font-bold">{currentTraveler.name}</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-500 text-xs font-semibold">Doc ID</span>
                      <span className="text-white text-sm font-mono">{currentTraveler.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500 text-xs font-semibold">Origin</span>
                      <span className="text-white text-sm">{currentTraveler.origin}</span>
                    </div>
                  </div>

                  {/* AI Risk Visualization (Only shows if tab >= 2) */}
                  {activeTab >= 2 && currentTraveler.score !== undefined && (
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                      className="p-4 bg-slate-950/50 rounded-xl border border-slate-800 flex items-center gap-4"
                    >
                      <div className="w-16 h-16 rounded-full border-4 border-slate-800 flex items-center justify-center relative overflow-hidden">
                        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                          <circle cx="28" cy="28" r="26" fill="transparent" stroke="currentColor" strokeWidth="4" 
                            className={`${currentTraveler.score > 70 ? 'text-rose-500' : currentTraveler.score > 30 ? 'text-amber-500' : 'text-emerald-500'}`}
                            strokeDasharray={`${(currentTraveler.score / 100) * 163} 163`}
                          />
                        </svg>
                        <span className="text-sm font-bold text-white relative z-10">{currentTraveler.score}%</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-400 uppercase tracking-widest">AI Risk Score</p>
                        <p className={`text-sm font-bold mt-1 
                          ${currentTraveler.score > 70 ? 'text-rose-400' : currentTraveler.score > 30 ? 'text-amber-400' : 'text-emerald-400'}
                        `}>
                          {currentTraveler.score > 70 ? 'CRITICAL RISK' : currentTraveler.score > 30 ? 'ELEVATED RISK' : 'LOW RISK'}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Final Status */}
                  {activeTab >= 3 && currentTraveler.riskLevel && (
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                      {currentTraveler.riskLevel === "HUMANITARIAN" && (
                        <div className="p-4 bg-purple-900/40 border border-purple-500/50 rounded-xl flex items-start gap-3 text-purple-200">
                          <HeartHandshake className="w-6 h-6 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-bold text-sm uppercase tracking-wider">Humanitarian Protocol</p>
                            <p className="text-xs mt-1 opacity-80">Asylum Seeker logged without traditional documentation. Biometric Identity generated. Proceeding to UNHCR routing.</p>
                          </div>
                        </div>
                      )}
                      {currentTraveler.riskLevel === "HIGH" && (
                        <div className="p-4 bg-rose-900/40 border border-rose-500/50 rounded-xl flex items-start gap-3 text-rose-200 shadow-[0_0_20px_rgba(225,29,72,0.3)]">
                          <ShieldAlert className="w-6 h-6 shrink-0 mt-0.5 animate-pulse" />
                          <div>
                            <p className="font-bold text-sm uppercase tracking-wider">Security Alert</p>
                            <p className="text-xs mt-1 opacity-80">High Risk Threat Detected. Dispatching border security immediately to terminal.</p>
                          </div>
                        </div>
                      )}
                      {currentTraveler.riskLevel === "LOW" && (
                        <div className="p-4 bg-emerald-900/40 border border-emerald-500/50 rounded-xl flex items-start gap-3 text-emerald-200">
                          <ShieldCheck className="w-6 h-6 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-bold text-sm uppercase tracking-wider">Clearance Granted</p>
                            <p className="text-xs mt-1 opacity-80">Traveler cleared all checks successfully. Fast-lane access provided.</p>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  )}
                  
                </motion.div>
              ) : (
                <motion.div key="no-traveler" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-40 flex flex-col items-center justify-center text-slate-500 border border-dashed border-slate-700/50 rounded-xl bg-slate-900/30">
                  <ScanFace className="w-8 h-8 opacity-50 mb-2" />
                  <p className="text-sm">Awaiting Checkpoint Scan...</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Real-time System Logs */}
          <div className="glass-panel p-6 rounded-2xl flex-1 flex flex-col border border-slate-700/50">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2"><Activity className="w-4 h-4" /> System Audit Log</span>
              {processingState !== "IDLE" && <RefreshCw className="w-4 h-4 animate-spin text-blue-400" />}
            </h3>
            
            <div className="flex-1 bg-slate-950/80 rounded-xl border border-slate-800 p-4 font-mono text-xs overflow-y-auto max-h-[400px]">
              <AnimatePresence>
                {logs.length === 0 ? (
                  <p className="text-slate-600 italic">System ready to intercept data.</p>
                ) : (
                  logs.map((log, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                      className={`mb-3 flex items-start gap-2 ${log.type === 'error' ? 'text-rose-400' : log.type === 'warning' ? 'text-amber-400' : log.type === 'success' ? 'text-emerald-400' : 'text-slate-300'}`}
                    >
                      <span className="text-[10px] text-slate-600 whitespace-nowrap pt-0.5">[{log.time}]</span>
                      <span>{log.msg}</span>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// Subcomponent for Timeline Layers
function LayerStep({ isActive, isProcessing, icon, title, desc }: { isActive: boolean, isProcessing: boolean, icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0.5, x: -10 }}
      animate={{ 
        opacity: isActive ? 1 : 0.4, 
        x: isActive ? 0 : -10,
        scale: isProcessing ? 1.02 : 1
      }}
      className={`relative pl-12 transition-all duration-500`}
    >
      <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center border-2 z-10 transition-colors duration-500
        ${isProcessing ? 'bg-indigo-600 border-indigo-400 shadow-[0_0_15px_rgba(79,70,229,0.5)]' : isActive ? 'bg-emerald-600 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)] text-white' : 'bg-slate-800 border-slate-600 text-slate-500'}
      `}>
        {isProcessing ? <RefreshCw className="w-4 h-4 animate-spin" /> : icon}
      </div>

      <div className={`p-5 rounded-2xl border transition-all duration-500
        ${isActive ? 'bg-slate-800/60 border-slate-600' : 'bg-slate-900/30 border-slate-800/50'}
        ${isProcessing && 'border-indigo-500/50 bg-indigo-900/10'}
      `}>
        <h3 className={`font-bold text-lg mb-1 transition-colors duration-500 ${isProcessing ? 'text-indigo-300' : isActive ? 'text-white' : 'text-slate-500'}`}>
          {title}
        </h3>
        <p className={`text-sm transition-colors duration-500 ${isActive ? 'text-slate-300' : 'text-slate-600'}`}>
          {desc}
        </p>
      </div>
    </motion.div>
  )
}
