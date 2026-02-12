"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function InquirePage() {
  return (
    <main className="min-h-screen bg-pop-cream flex flex-col items-center justify-center px-6 py-12">
      {/* Navigation back to main site */}
      <Link 
        href="/" 
        className="absolute top-8 left-8 text-pop-berry font-medium hover:text-pop-pink transition-colors flex items-center gap-2 group"
      >
        <span className="transition-transform group-hover:-translate-x-1">←</span> 
        Back to Home
      </Link>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-md w-full bg-white rounded-[4rem] shadow-2xl p-12 text-center border-2 border-pop-pink/10"
      >
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-5xl font-bold text-pop-berry italic mb-4">Get in Touch</h1>
          <div className="h-1 w-12 bg-pop-pink mx-auto rounded-full mb-6" />
          <p className="text-gray-500 leading-relaxed">
            We would love to be part of your special day. Reach out to us directly to start your custom order.
          </p>
        </header>

        {/* Contact Buttons */}
        <div className="space-y-4">
          <a 
            href="https://instagram.com/calgarypops" 
            target="_blank" 
            rel="noopener noreferrer"
            className="block w-full py-5 rounded-full border-2 border-pop-pink text-pop-berry font-bold hover:bg-pop-pink hover:text-white transition-all flex items-center justify-center gap-3 group"
          >
            <span className="text-xl">📸</span> 
            <span>DM @calgarypops</span>
          </a>

          <a 
            href="tel:+14038504686" 
            className="block w-full py-5 rounded-full bg-pop-berry text-white font-bold shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            <span className="text-xl">📞</span> 
            <span>+1 403-850-4686</span>
          </a>
        </div>

        {/* Location Footer */}
        <footer className="mt-12 pt-8 border-t border-pop-pink/10">
          <p className="text-[10px] text-gray-400 uppercase tracking-[0.3em] mb-1">Located in</p>
          <p className="text-lg font-semibold text-gray-700">Calgary, Alberta</p>
        </footer>
      </motion.div>

      <p className="mt-8 text-gray-400 text-xs italic opacity-60">
        Handcrafted sweets for your most special moments.
      </p>
    </main>
  );
}