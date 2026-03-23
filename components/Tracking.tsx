"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Package, CheckCircle2, Clock, Truck } from "lucide-react";

const Tracking = () => {
  const [trackingId, setTrackingId] = useState("");
  const [showResult, setShowResult] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingId.trim()) {
      setShowResult(true);
    }
  };

  return (
    <section id="tracking" className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent"></div>
      
      <div className="max-width-container relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              Lacak Pengiriman <span className="text-accent underline decoration-secondary">Real-Time</span>
            </h2>
            <p className="text-slate-400 text-lg">
              Masukkan nomor resi Anda untuk melihat status terbaru paket Anda di seluruh dunia.
            </p>
          </div>

          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4 mb-12">
            <div className="flex-1 relative">
              <Package className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 w-6 h-6" />
              <input
                type="text"
                placeholder="Masukkan Nomor Resi (Contoh: EXP-12345678)"
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-2xl py-5 pl-16 pr-6 text-xl font-medium focus:ring-2 focus:ring-accent outline-none placeholder:text-slate-500 transition-all"
              />
            </div>
            <button
              type="submit"
              className="bg-accent hover:bg-amber-600 text-white px-10 py-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg"
            >
              <Search className="w-6 h-6" /> Lacak Sekarang
            </button>
          </form>

          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-12 backdrop-blur-sm"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                  <p className="text-slate-400 text-sm uppercase font-bold tracking-widest mb-1">Nomor Resi</p>
                  <h3 className="text-2xl font-bold">{trackingId}</h3>
                </div>
                <div className="bg-emerald-500/20 text-emerald-400 px-6 py-2 rounded-full font-bold flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  Dalam Perjalanan
                </div>
              </div>

              {/* Steps */}
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-1 bg-white/10 hidden md:block"></div>
                
                <div className="space-y-12 relative">
                  {[
                    { status: "Pesanan Diterima", time: "22 Mar 2026, 09:00", icon: <CheckCircle2 className="w-6 h-6" />, active: true },
                    { status: "Barang di Warehouse Jakarta", time: "22 Mar 2026, 14:30", icon: <CheckCircle2 className="w-6 h-6" />, active: true },
                    { status: "Proses Bea Cukai Internasional", time: "23 Mar 2026, 08:15", icon: <Clock className="w-6 h-6 text-accent" />, active: false, current: true },
                    { status: "Pengiriman via Jalur Laut", time: "Estimasi: 25 Mar 2026", icon: <Truck className="w-6 h-6 text-slate-600" />, active: false },
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-8">
                       <div className={`relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${step.active || step.current ? "bg-accent text-white" : "bg-white/10 text-slate-500"}`}>
                         {step.icon}
                       </div>
                       <div>
                         <h4 className={`text-xl font-bold ${step.current ? "text-accent" : "text-white"}`}>{step.status}</h4>
                         <p className="text-slate-400 font-medium">{step.time}</p>
                       </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Tracking;
