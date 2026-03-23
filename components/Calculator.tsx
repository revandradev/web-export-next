"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calculator as CalcIcon, MapPin, Weight, Plane, Ship, ArrowRight } from "lucide-react";

const Calculator = () => {
  const [method, setMethod] = useState("air");

  return (
    <section id="calculator" className="py-24 bg-slate-50 dark:bg-slate-900 relative overflow-hidden">
      {/* Visual Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 blur-[100px] rounded-full -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 blur-[100px] rounded-full -ml-48 -mb-48"></div>

      <div className="max-width-container relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-5xl font-extrabold text-primary dark:text-white mb-8 leading-tight">
              Kalkulator <span className="text-accent tracking-wide">Biaya</span> Instan
            </h2>
            <p className="text-lg text-muted mb-10 leading-relaxed">
              Dapatkan estimasi biaya pengiriman secara real-time. Masukkan detail barang Anda dan pilih metode pengiriman yang paling sesuai.
            </p>
            
            <div className="space-y-6">
                {[
                    { icon: <MapPin className="text-secondary" />, title: "Transparan", desc: "Tanpa biaya tersembunyi" },
                    { icon: <Plane className="text-secondary" />, title: "Fleksibel", desc: "Udara atau Laut" },
                    { icon: <Weight className="text-secondary" />, title: "Presisi", desc: "Berdasarkan berat & dimensi" }
                ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
                        <div className="bg-slate-50 dark:bg-slate-900 p-2 rounded-lg">{item.icon}</div>
                        <div>
                            <h4 className="font-bold text-primary dark:text-white">{item.title}</h4>
                            <p className="text-sm text-muted">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <motion.div 
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="glass-card p-8 md:p-12 rounded-[40px] border-slate-200 dark:border-slate-800 shadow-2xl"
            >
              <div className="flex gap-4 p-2 bg-slate-100 dark:bg-slate-800 rounded-2xl mb-10">
                <button 
                  onClick={() => setMethod("air")}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-bold ${method === "air" ? "bg-white dark:bg-slate-700 text-secondary shadow-md scale-100" : "text-muted hover:text-primary scale-95"}`}
                >
                  <Plane className="w-5 h-5" /> Jalur Udara
                </button>
                <button 
                   onClick={() => setMethod("sea")}
                   className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all font-bold ${method === "sea" ? "bg-white dark:bg-slate-700 text-secondary shadow-md scale-100" : "text-muted hover:text-primary scale-95"}`}
                >
                  <Ship className="w-5 h-5" /> Jalur Laut
                </button>
              </div>

              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary dark:text-white ml-2 uppercase tracking-wide">Asal Negara</label>
                    <select className="w-full bg-slate-50 dark:bg-slate-900 border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-secondary/50 font-medium">
                        <option>Indonesia (ID)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary dark:text-white ml-2 uppercase tracking-wide">Tujuan Negara</label>
                    <select className="w-full bg-slate-50 dark:bg-slate-900 border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-secondary/50 font-medium">
                        <option>Amerika Serikat (US)</option>
                        <option>Belanda (NL)</option>
                        <option>Jepang (JP)</option>
                        <option>Singapura (SG)</option>
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary dark:text-white ml-2">Berat (kg)</label>
                    <input type="number" placeholder="0" className="w-full bg-slate-50 dark:bg-slate-900 border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-secondary/50" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-primary dark:text-white ml-2">Panjang (cm)</label>
                    <input type="number" placeholder="0" className="w-full bg-slate-50 dark:bg-slate-900 border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-secondary/50" />
                  </div>
                   <div className="space-y-2">
                    <label className="text-sm font-bold text-primary dark:text-white ml-2">Lebar (cm)</label>
                    <input type="number" placeholder="0" className="w-full bg-slate-50 dark:bg-slate-900 border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-secondary/50" />
                  </div>
                </div>

                <button className="w-full bg-primary hover:bg-black text-white py-5 rounded-2xl font-bold text-xl transition-all active:scale-[0.98] shadow-lg flex items-center justify-center gap-3">
                   Hitung Estimasi <ArrowRight className="w-6 h-6" />
                </button>

                <p className="text-xs text-center text-muted">*Estimasi belum termasuk asuransi dan pajak bea cukai di negara tujuan.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Calculator;
