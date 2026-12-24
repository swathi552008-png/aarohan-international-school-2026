"use client";
import { FormEvent, useState } from "react";

export default function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }
  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-3xl bg-white p-6 shadow-soft sm:p-8">
      <div><label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="name">Parent / Student Name</label><input id="name" name="name" required minLength={2} className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-gold" placeholder="Enter your name" /></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="email">Email Address</label><input id="email" name="email" type="email" required className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-gold" placeholder="name@example.com" /></div>
        <div><label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="phone">Phone Number</label><input id="phone" name="phone" type="tel" required pattern="[0-9+() -]{8,}" className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-gold" placeholder="+91 ..." /></div>
      </div>
      <div><label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="message">Message</label><textarea id="message" name="message" rows={4} required className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-gold" placeholder="How can we help?"></textarea></div>
      <button className="rounded-full bg-navy px-6 py-3 font-bold text-white transition hover:bg-blue-900" type="submit">Submit Enquiry</button>
      {submitted && <p role="status" className="rounded-xl bg-green-50 p-3 text-sm font-semibold text-green-800">Thank you! Your form has been validated. This demo does not send or store the enquiry.</p>}
      <p className="text-xs leading-5 text-slate-500">Frontend demonstration only. No backend or database is connected.</p>
    </form>
  );
}
