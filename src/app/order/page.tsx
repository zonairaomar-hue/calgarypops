"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import confetti from 'canvas-confetti';

export default function OrderPage() {
  const [dessert, setDessert] = useState("");
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const minQuantities: Record<string, number> = {
    "Chocolate Covered Strawberries": 12,
    "Dessert Cups": 15,
    "Cakepops": 25,
    "Cupcakes": 12,
  };

  useEffect(() => {
    if (submitted) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 999 };
      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) return clearInterval(interval);
        const particleCount = 50 * (timeLeft / duration);
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#FFD1DC', '#F48FB1'] });
        confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#FFD1DC', '#F48FB1'] });
      }, 250);
    }
  }, [submitted]);

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 21; hour++) {
      const displayHour = hour > 12 ? hour - 12 : hour;
      const ampm = hour >= 12 ? "PM" : "AM";
      slots.push(`${displayHour}:00 ${ampm}`);
      if (hour !== 21) slots.push(`${displayHour}:30 ${ampm}`);
    }
    return slots;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      address: formData.get("address"),
      dessert: formData.get("dessert"),
      quantity: formData.get("quantity"),
      deliveryDate: `${startDate?.toLocaleDateString()} at ${formData.get("time")}`,
      notes: formData.get("notes")
    };

    try {
      await fetch('https://script.google.com/macros/s/AKfycby14j6koPWlYX8soLSMmaDO-qdE1Y7dyDHYo7yg7l51iuHz8SC6bwxpzGqFegfgL7ta/exec', {
        method: 'POST',
        mode: 'no-cors', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      setSubmitted(true);
    } catch (error) {
      alert("Something went wrong. Please try again!");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-pop-cream flex items-center justify-center px-6">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center bg-white p-12 rounded-[4rem] shadow-xl border-2 border-pop-pink/10 max-w-md">
          <h1 className="text-4xl font-bold text-pop-berry italic mb-4">Thanks for ordering!</h1>
          <p className="text-gray-500 mb-8 font-body text-sm">You will receive an email or phone call regarding payment and order confirmation.</p>
          <Link href="/"><button className="px-10 py-4 rounded-full bg-pop-berry text-white font-bold shadow-lg">Back to Home</button></Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-pop-cream py-20 px-6 relative overflow-hidden">
      <style jsx global>{`
        .react-datepicker { border-radius: 2rem !important; border: 2px solid #FFD1DC !important; background-color: #FFF9F1 !important; font-family: inherit !important; }
        .react-datepicker__header { background-color: #FFD1DC !important; border-bottom: none !important; border-top-left-radius: 1.8rem !important; border-top-right-radius: 1.8rem !important; }
        .react-datepicker__day--selected { background-color: #F48FB1 !important; border-radius: 50% !important; }
        .react-datepicker__current-month { color: #F48FB1 !important; }
      `}</style>
      <Link href="/" className="fixed top-8 left-8 text-pop-berry font-bold z-50 flex items-center gap-2 group">← Back</Link>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto bg-white rounded-[3rem] shadow-xl p-8 md:p-12 border-2 border-pop-pink/10 relative z-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-pop-berry italic mb-2">Gift Box Inquiry</h1>
          <p className="text-gray-400 font-body text-xs tracking-widest uppercase">Handcrafted in Calgary, Alberta</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input name="name" type="text" placeholder="Full Name" className="p-5 rounded-2xl bg-pop-cream outline-none focus:ring-2 focus:ring-pop-pink" required />
            <input name="email" type="email" placeholder="Email" className="p-5 rounded-2xl bg-pop-cream outline-none focus:ring-2 focus:ring-pop-pink" required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input name="phone" type="tel" placeholder="Phone Number" className="p-5 rounded-2xl bg-pop-cream outline-none focus:ring-2 focus:ring-pop-pink" required />
            <input name="address" type="text" placeholder="Delivery Address" className="p-5 rounded-2xl bg-pop-cream outline-none focus:ring-2 focus:ring-pop-pink" required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <select name="dessert" value={dessert} onChange={(e) => setDessert(e.target.value)} className="w-full p-5 rounded-2xl bg-pop-cream outline-none cursor-pointer focus:ring-2 focus:ring-pop-pink appearance-none" required>
              <option value="">Choose Dessert...</option>
              <option value="Chocolate Covered Strawberries">Chocolate Covered Strawberries</option>
              <option value="Dessert Cups">Dessert Cups</option>
              <option value="Cakepops">Cakepops</option>
              <option value="Cupcakes">Cupcakes</option>
            </select>
            <input name="quantity" type="number" min={dessert ? minQuantities[dessert] : 1} placeholder={dessert ? `Min: ${minQuantities[dessert]}` : "Quantity"} className="p-5 rounded-2xl bg-pop-cream outline-none focus:ring-2 focus:ring-pop-pink" required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-pop-berry uppercase tracking-widest ml-4 text-left">Delivery Date</label>
              <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} className="w-full p-5 rounded-2xl bg-pop-cream outline-none font-medium text-pop-berry" placeholderText="Pick a date" minDate={new Date()} required />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-bold text-pop-berry uppercase tracking-widest ml-4 text-left">Delivery Time</label>
              <select name="time" className="p-5 rounded-2xl bg-pop-cream outline-none appearance-none cursor-pointer" required>
                <option value="">Select Time...</option>
                {generateTimeSlots().map(slot => <option key={slot} value={slot}>{slot}</option>)}
              </select>
            </div>
          </div>
          <textarea name="notes" rows={4} placeholder="Themes, colors, or custom notes..." className="w-full p-5 rounded-2xl bg-pop-cream outline-none resize-none font-body text-sm"></textarea>
          <button type="submit" disabled={loading} className="w-full py-5 rounded-full bg-pop-berry text-white font-bold shadow-lg active:scale-95 transition-all uppercase tracking-widest text-xs disabled:opacity-50">
            {loading ? "Sending..." : "Place Order Inquiry"}
          </button>
        </form>
      </motion.div>
    </main>
  );
}