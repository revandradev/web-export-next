"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Globe, ShieldCheck, Zap, Ship } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Global Logistics Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-transparent"></div>
      </div>

      <div className="max-width-container relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-white"
        >
          <div className="inline-flex items-center gap-2 bg-secondary/20 border border-secondary/30 px-4 py-2 rounded-full mb-6">
            <Globe className="w-4 h-4 text-accent" />
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Solusi Ekspor Global Terpercaya
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Bawa Produk Lokal ke <span className="text-accent">Pasar Dunia</span>
          </h1>
          <p className="text-lg text-slate-300 mb-10 max-w-lg leading-relaxed">
            Layanan ekspor barang end-to-end yang memudahkan UMKM dan bisnis Anda 
            untuk merambah pasar internasional dengan biaya transparan dan pengiriman aman.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#booking"
              className="bg-accent hover:bg-amber-600 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(217,119,6,0.5)]"
            >
              Mulai Ekspor Sekarang <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#services"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center transition-all"
            >
              Lihat Layanan
            </a>
          </div>

          <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 border-t border-white/10 pt-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-slate-300">Aman & Berasuransi</span>
            </div>
            <div className="flex items-center gap-2 mb-8 sm:mb-0">
              <Zap className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium text-slate-300">Pengiriman Cepat</span>
            </div>
          </div>
        </motion.div>

        {/* Optional floating card animation for desktop */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hidden md:block relative"
        >
          <div className="glass-card p-8 rounded-3xl border-white/10 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/20 blur-3xl rounded-full"></div>
             <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <p className="text-slate-400 text-xs uppercase font-bold tracking-widest mb-1">Status Pengiriman</p>
                    <h3 className="text-white text-2xl font-bold">In Transit</h3>
                  </div>
                  <div className="bg-accent/20 p-2 rounded-lg">
                    <Ship className="w-6 h-6 text-accent" />
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-accent animate-pulse"></div>
                    <div className="flex-1">
                      <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-accent w-2/3"></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                      <p className="text-slate-400 text-[10px] uppercase font-bold mb-1">Asal</p>
                      <p className="text-white font-bold">Jakarta, ID</p>
                    </div>
                    <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                      <p className="text-slate-400 text-[10px] uppercase font-bold mb-1">Tujuan</p>
                      <p className="text-white font-bold">Rotterdam, NL</p>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
