"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FloatingActionsProps {
  onOpenConsultation: () => void;
}

export default function FloatingActions({ onOpenConsultation }: FloatingActionsProps) {
  const [isVisible, setIsVisible] = useState(false);

  // Monitor scroll height to show sticky bar & floating button
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const handleWhatsAppChat = () => {
    const phoneNumber = "1234567890"; // Replace with your number
    const text = encodeURIComponent(
      "Hello Luxe Interiors, I am browsing your design gallery and would like to chat about a project."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");
  };

  return (
    <>
      {/* Floating WhatsApp Button (visible on all screens after scrolling) */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 20 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleWhatsAppChat}
            className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-40 p-4 rounded-full bg-accent text-white shadow-xl hover:bg-accent/95 transition-colors flex items-center justify-center border border-white/20"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle size={24} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Sticky Mobile CTA Bar */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-45 bg-card/90 backdrop-blur-md border-t border-accent/10 px-4 py-3 md:hidden shadow-2xl flex items-center justify-between"
          >
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-wider text-accent font-medium">Luxe Interiors</span>
              <span className="text-xs font-serif font-light text-foreground/80">Tailored Design Solutions</span>
            </div>
            <button
              onClick={onOpenConsultation}
              className="py-2.5 px-5 bg-accent text-white uppercase text-[10px] tracking-widest font-medium rounded-sm shadow-md hover:bg-accent/90 transition-all flex items-center gap-1.5"
            >
              <Calendar size={12} />
              Book Consult
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
