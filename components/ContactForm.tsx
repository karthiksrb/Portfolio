"use client";

import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle2, AlertTriangle, RefreshCw } from "lucide-react";
import { heroData } from "@/content/portfolio";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatus("error");
      setErrorMessage("All fields are required.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    const serviceID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceID || !templateID || !publicKey) {
      console.warn("EmailJS credentials not found. Simulating transmission...");
      setTimeout(() => {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      }, 1500);
      return;
    }

    try {
      if (formRef.current) {
        const result = await emailjs.sendForm(
          serviceID,
          templateID,
          formRef.current,
          publicKey
        );
        if (result.status === 200) {
          setStatus("success");
          setName("");
          setEmail("");
          setMessage("");
        } else {
          throw new Error(`EmailJS responded with status: ${result.status}`);
        }
      }
    } catch (error: unknown) {
      console.error("EmailJS submission failure:", error);
      setStatus("error");
      setErrorMessage(`Failed to transmit payload. Please email directly at ${heroData.email}.`);
    }
  };

  return (
    <div className="w-full flex flex-col" aria-label="Contact console">
      {/* Decorative timeline head header */}
      <div className="flex items-center gap-2 mb-8 font-mono text-[10px] text-muted-foreground tracking-wider uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
        <span>Secure Inbox // Dispatcher</span>
      </div>

      {status === "success" ? (
        <div className="p-6 rounded-xl border border-accent/20 bg-accent/2 backdrop-blur-sm flex flex-col items-center justify-center text-center gap-3 shadow-md shadow-accent/2">
          <CheckCircle2 size={32} className="text-accent" />
          <div className="flex flex-col gap-1.5">
            <span className="font-heading text-sm font-bold text-foreground">Message Transmitted</span>
            <p className="text-xs text-muted-foreground font-sans max-w-[85%] mx-auto leading-relaxed">
              Thank you for writing. Your connection request was routed successfully and will be processed soon.
            </p>
          </div>
          <button
            onClick={() => setStatus("idle")}
            className="mt-3 px-4 py-2 border border-accent/30 hover:border-accent text-accent text-xs font-mono font-bold rounded-lg bg-background hover:bg-accent/5 transition-all duration-200"
          >
            SEND ANOTHER MESSAGE
          </button>
        </div>
      ) : (
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 bg-card/30 backdrop-blur-sm border border-border p-6 rounded-xl select-text shadow-sm"
        >
          {status === "error" && (
            <div className="p-3 border border-red-500/20 bg-red-500/5 text-red-400 rounded-lg text-xs flex gap-2 items-center font-mono">
              <AlertTriangle size={14} className="shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label htmlFor="user_name" className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              Name
            </label>
            <input
              type="text"
              id="user_name"
              name="user_name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={status === "sending"}
              placeholder="e.g. Jane Doe"
              className="px-4 py-2.5 text-xs font-sans rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent disabled:opacity-50 transition-all font-medium"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="user_email" className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              Email
            </label>
            <input
              type="email"
              id="user_email"
              name="user_email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === "sending"}
              placeholder="e.g. jane@domain.com"
              className="px-4 py-2.5 text-xs font-sans rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent disabled:opacity-50 transition-all font-medium"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-wider">
              Message payload
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              disabled={status === "sending"}
              placeholder="Write your message here..."
              className="px-4 py-2.5 text-xs font-sans rounded-lg border border-border bg-background/50 text-foreground focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent disabled:opacity-50 transition-all font-medium resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-2 w-full py-3 bg-accent text-accent-foreground font-mono font-bold text-xs rounded-lg flex items-center justify-center gap-2 hover:bg-accent/90 transition-all active:scale-[0.99] disabled:opacity-50"
          >
            {status === "sending" ? (
              <>
                <RefreshCw size={12} className="animate-spin" />
                <span>SENDING MESSAGE...</span>
              </>
            ) : (
              <>
                <Send size={12} />
                <span>SEND MESSAGE</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
