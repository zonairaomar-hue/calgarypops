"use client";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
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

  const fadeInUp: Variants = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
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
      {/* NAVIGATION */}
      <motion.nav 
        style={{ opacity: navOpacity }}
        className="fixed top-4 left-4 right-4 z-[100] flex items-center justify-between md:justify-start gap-2 p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-2xl overflow-x-auto no-scrollbar"
      >
        <div className="flex items-center gap-1 min-w-max">
          <a href="#treats" onClick={(e) => scrollToSection(e, "treats")} className="px-4 md:px-6 py-2 rounded-full text-white font-bold tracking-widest uppercase text-[9px] md:text-[10px] hover:bg-pop-pink hover:text-pop-berry transition-all">Treats</a>
          <a href="#order" onClick={(e) => scrollToSection(e, "order")} className="px-4 md:px-6 py-2 rounded-full text-white font-bold tracking-widest uppercase text-[9px] md:text-[10px] hover:bg-pop-pink hover:text-pop-berry transition-all">Order</a>
          <a href="#about" onClick={(e) => scrollToSection(e, "about")} className="px-4 md:px-6 py-2 rounded-full text-white font-bold tracking-widest uppercase text-[9px] md:text-[10px] hover:bg-pop-pink hover:text-pop-berry transition-all">About</a>
        </div>
        <Link href="/order" className="px-5 md:px-6 py-2 rounded-full bg-pop-berry text-white font-bold tracking-widest uppercase text-[9px] md:text-[10px] hover:scale-105 transition-all shadow-lg whitespace-nowrap">Inquire</Link>
      </motion.nav>

      {/* HERO SECTION */}
      <section className="relative h-[90vh] md:h-screen w-full overflow-hidden flex items-center justify-center">
        <video autoPlay loop muted playsInline className="absolute z-0 w-full h-full object-cover">
          <source src="/eventsetup.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-pop-pink/20 z-10 backdrop-blur-[1px]" />
        <div className="relative z-20 text-center text-white px-6">
          <h1 className="text-5xl md:text-9xl font-bold drop-shadow-xl italic leading-tight">Calgary <span className="text-pop-pink">Pops</span></h1>
          <p className="mt-6 text-lg md:text-2xl font-medium drop-shadow-md italic opacity-90 tracking-wide max-w-lg mx-auto">Modern treats for your most special events.</p>
        </div>
      </section>

      {/* 1. TREATS GRID (Moved Up) */}
      <section id="treats" className="py-20 px-6 bg-pop-cream">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold text-pop-berry italic">The Treats</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-12">
            {[
              { title: "Cakepops", img: "/cakepop1.jpg", desc: "Hand-rolled and dipped in premium chocolate." },
              { title: "Cupcakes", img: "/cupcake2.jpg", desc: "Gourmet cupcakes piped with signature buttercream." },
              { title: "Dessert Cups", img: "/cups1.jpg", desc: "Elegant layered parfaits in 5oz and 3oz portions." },
              { title: "Chocolate Strawberries", img: "/strawberry3.jpg", desc: "Juicy strawberries hand-dipped in rich chocolate." }
            ].map((treat, idx) => (
              <motion.div key={idx} initial="initial" whileInView="whileInView" transition={{ duration: 0.6 }} variants={fadeInUp} viewport={{ once: true }} className="flex flex-col items-center text-center">
                <div className="w-full max-w-[380px] h-[280px] rounded-[3rem] overflow-hidden shadow-md border-4 border-white mb-4">
                  <img src={treat.img} alt={treat.title} className="w-full h-full object-cover" />
                </div>
                <div className="bg-white/60 p-6 rounded-[2.5rem] border border-pop-pink/20 w-full flex-grow">
                  <h3 className="text-2xl font-bold mb-2 text-gray-800">{treat.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{treat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ORDER CARDS */}
      <section id="order" className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-5xl font-bold text-pop-berry italic mb-4">Start Your Order</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Whether it's a small gift or a grand celebration, we handle every detail with care.</p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div initial="initial" whileInView="whileInView" transition={{ duration: 0.6 }} variants={fadeInUp} viewport={{ once: true }} className="bg-pop-cream/30 p-8 rounded-[4rem] border-2 border-pop-pink/10 flex flex-col items-center text-center">
            <div className="w-full h-[220px] rounded-[3rem] overflow-hidden mb-6 border-2 border-white shadow-lg">
              <img src="/giftbox.jpeg" alt="Gift Box" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-3xl font-bold mb-2 text-pop-berry italic">Gift Boxes</h3>
            <p className="text-gray-500 mb-8 text-sm">Send a curated box of sweets with a personalized note to someone special in YYC.</p>
            <Link href="/order" className="w-full mt-auto">
              <button className="w-full py-4 rounded-full border-2 border-pop-pink text-pop-berry font-bold hover:bg-pop-pink hover:text-white transition-all shadow-sm">Order Gift Box</button>
            </Link>
          </motion.div>
          
          <motion.div initial="initial" whileInView="whileInView" transition={{ duration: 0.6, delay: 0.1 }} variants={fadeInUp} viewport={{ once: true }} className="bg-pop-cream/30 p-8 rounded-[4rem] border-2 border-pop-pink/10 flex flex-col items-center text-center">
            <div className="w-full h-[220px] rounded-[3rem] overflow-hidden mb-6 border-2 border-white shadow-lg">
              <img src="/setupbox.jpeg" alt="Event Setup" className="w-full h-full object-cover" />
            </div>
            <h3 className="text-3xl font-bold mb-2 text-pop-berry italic">Event Inquiry</h3>
            <p className="text-gray-500 mb-8 text-sm">Weddings, birthdays, and engagements. Let us create a custom dessert display for your guests.</p>
            <Link href="/order" className="w-full mt-auto">
              <button className="w-full py-4 rounded-full bg-pop-berry text-white font-bold shadow-lg hover:scale-[1.02] transition-transform">Inquire Now</button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 3. DELIVERY SECTION */}
      <section className="py-20 px-6 bg-pop-cream border-t border-pop-pink/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-bold text-pop-berry italic leading-tight mb-4">We Deliver <br className="hidden md:block"/> To Your Door</h2>
            <p className="text-gray-500 text-lg max-w-sm mx-auto md:mx-0">Handcrafted treats delivered straight to your door across all quadrants of Calgary.</p>
          </div>
          <motion.div initial="initial" whileInView="whileInView" transition={{ duration: 0.6 }} variants={fadeInUp} viewport={{ once: true }} className="w-full max-w-[240px] bg-white p-8 rounded-[3.5rem] border border-pop-pink/20 shadow-xl z-20">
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
          <div className="flex-1 w-full max-w-[320px] md:max-w-md aspect-square bg-white rounded-[4rem] border-2 border-pop-pink/20 flex items-center justify-center relative p-10 shadow-2xl">
            <svg viewBox="0 0 200 200" className="w-full h-full text-pop-pink fill-pop-pink/5 stroke-current">
              <path d="M40,60 L160,40 L180,140 L140,180 L40,160 Z" />
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl z-10">📍</div>
          </div>
        </div>
      </section>

      {/* 4. OUR STORY (Moved to Bottom) */}
      <section id="about" className="py-20 px-6 bg-white border-t border-pop-pink/10">
        <div className="max-w-3xl mx-auto">
          <motion.div initial="initial" whileInView="whileInView" transition={{ duration: 0.6 }} variants={fadeInUp} viewport={{ once: true }} className="mb-10 text-center md:text-left">
            <h2 className="text-4xl font-bold text-pop-berry italic mb-2">Our Story</h2>
            <div className="h-1 w-12 bg-pop-pink rounded-full mx-auto md:mx-0"></div>
          </motion.div>
          <div className="space-y-8 text-gray-700 leading-relaxed">
            <motion.div initial="initial" whileInView="whileInView" transition={{ duration: 0.6, delay: 0.1 }} variants={fadeInUp} viewport={{ once: true }} className="space-y-4 text-center md:text-left">
              <p className="text-xl md:text-2xl text-gray-900 font-medium">A commitment to hard work and local sweetness.</p>
              <p>We chose Calgary as our home because we value the spirit of opportunity and the rewards of a job well done. For us, every treat is an investment in this community.</p>
            </motion.div>
            <motion.div initial="initial" whileInView="whileInView" transition={{ duration: 0.6, delay: 0.2 }} variants={fadeInUp} viewport={{ once: true }} className="p-8 bg-pop-cream/30 rounded-[2.5rem] border-l-4 border-pop-pink shadow-sm">
              <p className="italic text-gray-900 text-lg mb-4">"These recipes are our legacy, built on standard, quality, and time," my mother would say.</p>
              <p className="text-gray-600">Every treat we create is a testament to family values passed from my Mother's hands to ours. We take pride in serving Calgary with integrity and excellence.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 bg-pop-cream text-center border-t border-pop-pink/20">
        <h2 className="text-xl font-bold text-pop-berry italic">CalgaryPops</h2>
        <div className="flex justify-center gap-6 text-gray-400 text-[10px] tracking-widest uppercase mt-4">
          <a href="https://instagram.com/calgarypops" target="_blank" className="hover:text-pop-berry transition-colors">Instagram</a>
          <span>•</span>
          <a href="tel:+14038504686" className="hover:text-pop-berry transition-colors">Phone</a>
        </div>
      </footer>
    </main>
  );
}