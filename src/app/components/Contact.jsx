"use client";

import React, { useState } from "react";

export default function Contact() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle" | "sending" | "success")

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    
    //post form
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      setMessage("");
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto border-t border-neutral-900 text-center">
      <h2 className="text-4xl font-bold tracking-widest text-purple-500 uppercase mb-2">Contact</h2>
      <p className="text-neutral-400 mb-10 text-xl">Have an ambitious project in mind? Drop us a line below.</p>

      {status === "success" ? (
        <div className="p-6 rounded-2xl bg-neutral-800 border border-neutral-800 text-purple-500 max-w-md mx-auto">
          Thank you! We will reach out to you within 24 hours.
        </div>
        
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 text-left max-w-md mx-auto">
          <div>
            <label className="block text-[15px] font-medium text-neutral-600 mb-1.5" htmlFor="email">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="type email"
              className="w-full rounded-lg border border-neutral-900 bg-neutral-950 px-4 py-3 text-sm text-white placeholder-neutral-600 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
            />
          </div>
          <div>
            <label className="block text-[15px] font-medium text-neutral-600 mb-1.5" htmlFor="message">Project Details</label>
            <textarea
              id="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your brand..."
              className="w-full rounded-lg border border-neutral-900 bg-neutral-950 px-4 py-3 text-sm text-white placeholder-neutral-600 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-lg bg-white py-3 text-sm font-semibold text-black hover:bg-neutral-400 active:scale-[0.99] transition-all disabled:bg-neutral-700"
          >
            {status === "sending" ? "Sending..." : "Submit"}
          </button>
        </form>
      )}
    </section>
  );
}
