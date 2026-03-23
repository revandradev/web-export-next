"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shirt, Utensils, Hammer, Laptop, Package, Globe } from "lucide-react";

const services = [
  {
    icon: <Shirt className="w-10 h-10" />,
    title: "Fashion & Textile",
    description: "Ekspor pakaian, kain tradisional, dan produk fashion ke pasar global.",
  },
  {
    icon: <Utensils className="w-10 h-10" />,
    title: "Food & Beverage",
    description: "Pengiriman produk makanan olahan dengan standar keamanan internasional.",
  },
  {
    icon: <Hammer className="w-10 h-10" />,
    title: "Handicraft & Decor",
    description: "Kirim produk kerajinan tangan dan dekorasi rumah dengan penanganan ahli.",
  },
  {
    icon: <Laptop className="w-10 h-10" />,
    title: "Electronics",
    description: "Layanan ekspedisi khusus untuk barang elektronik dan komponen teknologi.",
  },
  {
    icon: <Package className="w-10 h-10" />,
    title: "General Cargo",
    description: "Segala jenis paket lainnya dengan sistem konsolidasi yang efisien.",
  },
  {
    icon: <Globe className="w-10 h-10" />,
    title: "Custom Solutions",
    description: "Konsultasi strategis untuk kebutuhan ekspor spesifik bisnis Anda.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white dark:bg-slate-950">
      <div className="max-width-container">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-primary dark:text-white mb-6"
          >
            Kategori Barang <span className="text-secondary tracking-wide">Populer</span>
          </motion.h2>
          <motion.p 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.1 }}
             className="text-lg text-muted max-w-2xl mx-auto"
          >
            Kami melayani berbagai kategori produk dengan penanganan khusus sesuai standar ekspor internasional.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-10 rounded-3xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-900 transition-all hover:shadow-2xl group"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white dark:bg-slate-800 text-secondary mb-8 group-hover:bg-secondary group-hover:text-white transition-all shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-primary dark:text-white mb-4">
                {item.title}
              </h3>
              <p className="text-muted leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
