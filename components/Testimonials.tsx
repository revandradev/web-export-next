"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Budi Santoso",
    role: "Owner, Batik Harmoni",
    content: "ExportID sangat membantu usaha batik kami menembus pasar Eropa. Prosesnya transparan dan timnya sangat responsif membantu dokumentasi.",
    rating: 5,
    avatar: "BS"
  },
  {
    name: "Siti Aminah",
    role: "Founder, Sambal Nusantara",
    content: "Pengiriman produk makanan olahan jadi jauh lebih mudah. Tracking-nya akurat dan barang sampai ke Amerika dengan kondisi sangat baik.",
    rating: 5,
    avatar: "SA"
  },
  {
    name: "Andi Wijaya",
    role: "CEO, TechCraft Indo",
    content: "Layanan terbaik untuk ekspor furniture. Kalkulator biayanya sangat membantu dalam menentukan harga jual kami di pasar global.",
    rating: 4,
    avatar: "AW"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-width-container">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-primary dark:text-white mb-6"
          >
            Apa Kata <span className="text-secondary">Pelanggan</span> Kami
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted max-w-2xl mx-auto"
          >
            Kepercayaan Anda adalah prioritas kami. Lihat bagaimana kami membantu bisnis lokal tumbuh di pasar internasional.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-[32px] border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < item.rating ? "text-accent fill-accent" : "text-slate-300"}`} 
                    />
                  ))}
                </div>
                <Quote className="w-10 h-10 text-secondary/20 mb-4" />
                <p className="text-slate-600 dark:text-slate-400 italic mb-8 leading-relaxed">
                  "{item.content}"
                </p>
              </div>
              
              <div className="flex items-center gap-4 border-t border-slate-100 dark:border-slate-800 pt-6">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold">
                  {item.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-primary dark:text-white">{item.name}</h4>
                  <p className="text-xs text-muted uppercase tracking-wider font-semibold">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
