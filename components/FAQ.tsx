"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Apa saja syarat utama untuk mulai ekspor?",
    answer: "Syarat utama meliputi legalitas usaha (NIB), dokumen produk (Invoice, Packing List), dan pemahaman mengenai regulasi di negara tujuan. Tim kami siap membantu Anda menyiapkan semua dokumen ini."
  },
  {
    question: "Berapa lama estimasi pengiriman ke luar negeri?",
    answer: "Estimasi tergantung jalur yang dipilih. Jalur udara biasanya memakan waktu 3-7 hari kerja, sedangkan jalur laut berkisar antara 14-30 hari tergantung jarak negara tujuan."
  },
  {
    question: "Apakah ExportID menyediakan asuransi pengiriman?",
    answer: "Ya, kami menyediakan opsi asuransi pengiriman untuk melindungi barang Anda dari risiko kerusakan atau kehilangan selama perjalanan internasional."
  },
  {
    question: "Bagaimana cara menghitung biaya pengiriman?",
    answer: "Biaya dihitung berdasarkan berat aktual atau berat volume (panjang x lebar x tinggi / 5000), tergantung mana yang lebih besar. Anda bisa menggunakan kalkulator biaya di website kami."
  },
  {
    question: "Apakah ada batasan berat minimal?",
    answer: "Untuk jalur udara, minimal pengiriman adalah 1 kg. Sedangkan untuk jalur laut (LCL/Consolidation), minimal pengiriman biasanya mulai dari 0.1 CBM atau sekitar 5-10 kg tergantung destinasi."
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <div className="max-width-container">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 text-secondary mb-6"
          >
            <HelpCircle className="w-8 h-8" />
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-primary dark:text-white mb-6"
          >
            Pertanyaan yang <span className="text-accent">Sering Diajukan</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted max-w-2xl mx-auto"
          >
            Temukan jawaban cepat untuk pertanyaan umum seputar layanan ekspor kami.
          </motion.p>
        </div>

        <div className="max-width-container max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`border rounded-2xl transition-all duration-300 ${
                activeIndex === index 
                  ? "bg-white dark:bg-slate-800 border-secondary ring-1 ring-secondary" 
                  : "bg-white/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-secondary/50"
              }`}
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
              >
                <span className={`text-lg font-bold transition-colors ${activeIndex === index ? "text-secondary" : "text-primary dark:text-white"}`}>
                  {faq.question}
                </span>
                <div className={`p-1 rounded-full transition-all duration-300 ${activeIndex === index ? "bg-secondary text-white rotate-180" : "bg-slate-100 dark:bg-slate-800 text-slate-500"}`}>
                  {activeIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-muted leading-relaxed font-medium">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
