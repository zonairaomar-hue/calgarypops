"use client";
import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import confetti from 'canvas-confetti';
import Link from 'next/link';

export default function OrderPage() {
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    data.deliveryDate = startDate ? startDate.toLocaleDateString() : "";

    try {
      await fetch(process.env.NEXT_PUBLIC_APPS_SCRIPT_URL!, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify(data),
      });
      
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#F48FB1', '#AD1457', '#FCE4EC']
      });
      
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting form", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-pop-cream flex items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-6">
          <h1 className="text-5xl font-bold text-pop-berry italic">Thank You!</h1>
          <p className="text-gray-600">Your order has been received. We will contact you shortly to confirm the details.</p>
          <Link href="/">
            <button className="px-10 py-4 rounded-full bg-pop-berry text-white font-bold uppercase tracking-widest text-xs shadow-lg">Back to Home</button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-pop-cream py-12 px-6">
      <div className="max-w-2xl mx-auto bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border-2 border-pop-pink/10">
        <h1 className="text-4xl font-bold text-pop-berry italic mb-8 text-center">Place Your Order</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input name="name" placeholder="Your Name" className="p-4 rounded-2xl bg-pop-cream outline-none font-medium" required />
            <input name="email" type="email" placeholder="Email Address" className="p-4 rounded-2xl bg-pop-cream outline-none font-medium" required />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold text-pop-berry uppercase tracking-widest ml-4">Delivery Date</label>
            <DatePicker 
              selected={startDate} 
              onChange={(date: Date | null) => setStartDate(date)} 
              className="w-full p-4 rounded-2xl bg-pop-cream outline-none font-medium text-pop-berry" 
              placeholderText="Pick a date" 
              minDate={new Date()} 
              required 
            />
          </div>
          <select name="dessert" className="w-full p-4 rounded-2xl bg-pop-cream outline-none font-medium appearance-none" required>
            <option value="">Select a Treat</option>
            <option value="Cakepops">Cakepops</option>
            <option value="Cupcakes">Cupcakes</option>
            <option value="Dessert Cups">Dessert Cups</option>
            <option value="Strawberries">Chocolate Strawberries</option>
          </select>
          <textarea name="notes" placeholder="Special Requests (Flavors, Theme, etc.)" className="w-full p-4 rounded-2xl bg-pop-cream outline-none font-medium h-32"></textarea>
          <button type="submit" disabled={isSubmitting} className="w-full py-5 rounded-full bg-pop-berry text-white font-bold uppercase tracking-widest shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50">
            {isSubmitting ? 'Submitting...' : 'Send Inquiry'}
          </button>
        </form>
      </div>
    </main>
  );
}