"use client";

import React from "react";
import { Ship, Instagram, Facebook, Twitter, Linkedin, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-white pt-24 pb-12 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-width-container">
        <div className="grid md:grid-cols-12 gap-16 mb-20">
          <div className="md:col-span-5">
            <a href="#" className="flex items-center gap-3 mb-8 group">
              <div className="bg-white p-2.5 rounded-xl group-hover:bg-accent transition-colors">
                <Ship className="w-7 h-7 text-primary" />
              </div>
              <span className="text-3xl font-extrabold tracking-tighter">
                Export<span className="text-secondary">ID</span>
              </span>
            </a>
            <p className="text-slate-400 text-lg leading-relaxed max-w-sm mb-10">
              Menghubungkan produk lokal terbaik dengan pasar global secara efisien, transparan, dan terpercaya.
            </p>
            <div className="flex gap-4">
               {[Instagram, Facebook, Twitter, Linkedin].map((Icon, i) => (
                 <a key={i} href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center hover:bg-secondary transition-all hover:-translate-y-1">
                   <Icon className="w-5 h-5" />
                 </a>
               ))}
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div className="space-y-6">
              <h4 className="font-bold text-lg uppercase tracking-widest text-accent/80 text-sm">Layanan</h4>
              <ul className="space-y-4 text-slate-400 font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Udara (Air)</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Laut (Sea)</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Konsolidasi</a></li>
                <li><a href="#" className="hover:text-white transition-colors">DDP Service</a></li>
              </ul>
            </div>
             <div className="space-y-6">
              <h4 className="font-bold text-lg uppercase tracking-widest text-accent/80 text-sm">Perusahaan</h4>
              <ul className="space-y-4 text-slate-400 font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Tentang Kami</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Karir</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kontak</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
             <div className="space-y-6">
              <h4 className="font-bold text-lg uppercase tracking-widest text-accent/80 text-sm">Bantuan</h4>
              <ul className="space-y-4 text-slate-400 font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Pusat Bantuan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-500 font-medium text-sm">
            © 2026 ExportID Global Logistics. Hak Cipta Dilindungi Undang-Undang.
          </p>
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-slate-400 hover:text-white font-bold transition-all"
          >
            Back to Top <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/10"><ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" /></div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
