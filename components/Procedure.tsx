"use client";

import React from "react";
import { motion } from "framer-motion";
import { ListChecks, FileText, PackageCheck, Send, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: <ListChecks className="w-8 h-8" />,
    title: "Cek Regulasi",
    desc: "Pastikan produk Anda memenuhi standar ekspor negara tujuan."
  },
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Dokumentasi",
    desc: "Siapkan Invoice, Packing List, dan dokumen legalitas lainnya."
  },
  {
    icon: <PackageCheck className="w-8 h-8" />,
    title: "Packing & Pickup",
    desc: "Kemas barang dengan aman, tim kami akan menjemput paket Anda."
  },
  {
    icon: <Send className="w-8 h-8" />,
    title: "Pengiriman",
    desc: "Barang dikirim dan dipantau hingga sampai ke tangan penerima."
  }
];

const Procedure = () => {
  return (
    <section id="procedure" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-width-container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-extrabold text-primary dark:text-white mb-6">
              Langkah Mudah <span className="text-secondary">Ekspor</span> Barang
            </h2>
            <p className="text-lg text-muted">
              Kami menyederhanakan proses ekspor yang kompleks menjadi 4 langkah sederhana untuk bisnis Anda.
            </p>
          </div>
          <a href="#booking" className="group flex items-center gap-2 text-secondary font-bold text-lg hover:text-primary transition-colors">
            Mulai Sekarang <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-[2px] bg-slate-100 dark:bg-slate-800 -z-10"></div>
              )}
              <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-3xl group-hover:bg-white dark:group-hover:bg-slate-800 transition-all hover:shadow-xl group-hover:border-secondary/30">
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 text-secondary flex items-center justify-center mb-6 shadow-sm border border-slate-100 dark:border-slate-700 group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-bold bg-secondary/10 text-secondary px-2 py-1 rounded-md">0{i+1}</span>
                  <h3 className="text-xl font-bold text-primary dark:text-white">{step.title}</h3>
                </div>
                <p className="text-muted text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Procedure;
