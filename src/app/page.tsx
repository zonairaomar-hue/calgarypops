"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  const deliveryPrices = [
    { zone: "NW", price: "$5" },
    { zone: "NE", price: "$20" },
    { zone: "SW", price: "$15" },
    { zone: "SE", price: "$20" },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen relative bg-pop-cream overflow-x-hidden">
      
      {/* MOBILE-READY NAVIGATION */}
      <motion.nav 
        style={{ opacity: navOpacity }}
        className="fixed top-4 left-4 right-4 z-[100] flex items-center justify-between md:justify-start gap-2 p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-2xl overflow-x-auto no-scrollbar"
      >
        <div className="flex items-center gap-1 min-w-max">
          <a href="#treats" onClick={(e) => scrollToSection(e, "treats")} className="px-4 md:px-6 py-2 rounded-full text-white font-bold tracking-widest uppercase text-[9px] md:text-[10px] hover:bg-pop-pink transition-all">Treats</a>
          <a href="#order" onClick={(e) => scrollToSection(e, "order")} className="px-4 md:px-6 py-2 rounded-full text-white font-bold tracking-widest uppercase text-[9px] md:text-[10px] hover:bg-pop-pink transition-all">Order</a>
          <a href="#about" onClick={(e) => scrollToSection(e, "about")} className="px-4 md:px-6 py-2 rounded-full text-white font-bold tracking-widest uppercase text-[9px] md:text-[10px] hover:bg-pop-pink transition-all">About</a>
        </div>
        <Link href="/order" className="px-5 md:px-6 py-2 rounded-full bg-pop-berry text-white font-bold tracking-widest uppercase text-[9px] md:text-[10px] hover:scale-105 transition-all shadow-lg whitespace-nowrap">Inquire</Link>
      </motion.nav>

      {/* RESPONSIVE HERO SECTION */}
      <section className="relative h-[90vh] md:h-screen w-full overflow-hidden flex items-center justify-center">
        <video autoPlay loop muted playsInline className="absolute z-0 w-full h-full object-cover">
          <source src="/eventsetup.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-pop-pink/20 z-10 backdrop-blur-[1px]" />
        <div className="relative z-20 text-center text-white px-6">
          <h1 className="text-5xl md:text-9xl font-bold drop-shadow-xl italic leading-tight">
            Calgary <span className="text-pop-pink">Pops</span>
          </h1>
          <p className="mt-6 text-lg md:text-2xl font-medium drop-shadow-md italic opacity-90 tracking-wide max-w-lg mx-auto">
            Modern treats for your most special events.
          </p>
        </div>
      </section>

      {/* MOBILE-READY ABOUT SECTION */}
      <section id="about" className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <motion.div {...fadeInUp} className="mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-pop-berry italic mb-2">Our Heritage</h2>
            <div className="h-1 w-12 bg-pop-pink rounded-full"></div>
          </motion.div>

          <div className="space-y-6 text-gray-700 text-base md:text-lg leading-relaxed">
            <motion.div {...fadeInUp}>
              <p className="text-xl md:text-2xl text-gray-900 font-medium mb-4">A commitment to hard work and local tradition.</p>
              <p>We chose Calgary as our home because we value the spirit of opportunity and the rewards of a job well done. Armed with the tattered notebooks of a Master Chef, we set out to build something of value for our new community.</p>
            </motion.div>
            
            <motion.div {...fadeInUp} className="p-6 bg-pop-cream/30 rounded-[2rem] border-l-4 border-pop-pink">
              <p className="italic text-gray-800 font-medium">"These recipes are our legacy—built on standard, quality, and time."</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RESPONSIVE DELIVERY SECTION (Stacked on Mobile) */}
      <section className="py-16 px-6 bg-pop-cream">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-bold text-pop-berry italic leading-tight mb-4">We Deliver <br className="hidden md:block"/> To Your Door</h2>
            <p className="text-gray-500 text-base md:text-lg max-w-sm mx-auto md:mx-0">Handcrafted treats delivered straight to your celebration across Calgary.</p>
          </div>

          <motion.div {...fadeInUp} className="w-full max-w-[280px] bg-white/80 backdrop-blur-md p-8 rounded-[3rem] border border-pop-pink/20 shadow-xl order-3 md:order-2">
            <h4 className="text-[10px] font-bold text-pop-berry uppercase tracking-[0.2em] mb-4 text-center">YYC Delivery</h4>
            <div className="space-y-4">
              {deliveryPrices.map((item) => (
                <div key={item.zone} className="flex justify-between items-center border-b border-pop-pink/10 pb-2">
                  <span className="text-pop-berry font-bold text-[11px] uppercase tracking-widest">{item.zone} Calgary</span>
                  <span className="text-pop-pink font-black text-[12px]">{item.price}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="flex-1 w-full max-w-[320px] md:max-w-md aspect-square bg-white rounded-[4rem] border-2 border-pop-pink/20 flex items-center justify-center relative p-10 shadow-2xl order-2 md:order-3">
            <svg viewBox="0 0 200 200" className="w-full h-full text-pop-pink fill-pop-pink/5 stroke-current">
              <path d="M40,60 L160,40 L180,140 L140,180 L40,160 Z" />
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl z-10">📍</div>
          </div>
        </div>
      </section>

      <footer className="py-10 bg-pop-cream text-center border-t border-pop-pink/20">
        <h2 className="text-xl font-bold text-pop-berry italic">CalgaryPops</h2>
        <p className="text-[10px] text-gray-400 mt-2 tracking-widest uppercase">Handcrafted with Integrity</p>
      </footer>
    </main>
  );
}