"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Phone, Send, User, Mail, Package } from "lucide-react";

const BookingForm = () => {
  return (
    <section id="booking" className="py-24 bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <div className="max-width-container">
        <div className="glass-card rounded-[50px] overflow-hidden border-slate-200 dark:border-slate-800 shadow-2xl">
          <div className="grid lg:grid-cols-2">
            {/* Left Side: Info */}
            <div className="bg-primary p-12 lg:p-20 text-white relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 blur-[80px] rounded-full -mr-32 -mt-32"></div>
              
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-extrabold mb-8 leading-tight">
                  Siap Melakukan <span className="text-accent">Ekspor</span> Pertama Anda?
                </h2>
                <p className="text-slate-400 text-lg mb-12">
                  Isi formulir singkat ini dan tim konsultan ekspor kami akan menghubungi Anda dalam waktu kurang dari 24 jam.
                </p>

                <div className="space-y-8">
                  <div className="flex items-center gap-6">
                    <div className="bg-white/10 p-4 rounded-2xl text-accent">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">Hubungi Kami</p>
                      <p className="text-xl font-bold">+62 812-3456-7890</p>
                    </div>
                  </div>
                   <div className="flex items-center gap-6">
                    <div className="bg-white/10 p-4 rounded-2xl text-accent">
                      <MessageSquare className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">WhatsApp Support</p>
                      <p className="text-xl font-bold">Tersedia 24/7</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Form */}
            <div className="p-12 lg:p-20 bg-white dark:bg-slate-900">
                <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                             <label className="text-sm font-bold text-primary dark:text-white ml-2">Nama Lengkap</label>
                             <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input type="text" placeholder="John Doe" className="w-full bg-slate-50 dark:bg-slate-800 border-none pl-12 pr-6 py-4 rounded-2xl focus:ring-2 focus:ring-secondary/50" />
                             </div>
                        </div>
                        <div className="space-y-2">
                             <label className="text-sm font-bold text-primary dark:text-white ml-2">Email Bisnis</label>
                             <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input type="email" placeholder="john@company.com" className="w-full bg-slate-50 dark:bg-slate-800 border-none pl-12 pr-6 py-4 rounded-2xl focus:ring-2 focus:ring-secondary/50" />
                             </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-primary dark:text-white ml-2">Kategori Produk</label>
                        <div className="relative">
                            <Package className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                            <select className="w-full bg-slate-50 dark:bg-slate-800 border-none pl-12 pr-6 py-4 rounded-2xl focus:ring-2 focus:ring-secondary/50 font-medium">
                                <option>Aksi (Fashion, Kerajinan, dll)</option>
                                <option>Makanan & Minuman</option>
                                <option>Produk Digital/Elektronik</option>
                                <option>Lainnya</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-primary dark:text-white ml-2">Pesan Tambahan</label>
                        <textarea rows={4} placeholder="Ceritakan kebutuhan ekspor Anda..." className="w-full bg-slate-50 dark:bg-slate-800 border-none px-6 py-4 rounded-2xl focus:ring-2 focus:ring-secondary/50"></textarea>
                    </div>

                    <button className="w-full bg-secondary hover:bg-blue-700 text-white py-5 rounded-2xl font-bold text-xl transition-all shadow-lg flex items-center justify-center gap-3 active:scale-[0.98]">
                        Kirim Permintaan <Send className="w-5 h-5" />
                    </button>
                </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
