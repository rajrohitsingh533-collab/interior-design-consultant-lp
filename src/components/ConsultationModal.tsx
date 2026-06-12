"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageSquare, Check, Phone } from "lucide-react";

// Form validation schema using Zod
const consultationSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters" }),
  phone: z.string().min(8, { message: "Please enter a valid phone number" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  propertyType: z.string().min(1, { message: "Please select a property type" }),
  propertySize: z.string().min(1, { message: "Please enter property size (e.g. 2,000 sq ft)" }),
  budgetRange: z.string().min(1, { message: "Please select a budget range" }),
  location: z.string().min(2, { message: "Please enter your project location" }),
  stylePreference: z.string().min(1, { message: "Please select a design style preference" }),
  message: z.string().max(500, { message: "Message cannot exceed 500 characters" }).optional(),
});

type ConsultationFormValues = z.infer<typeof consultationSchema>;

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
  const [isMobile, setIsMobile] = React.useState(false);

  // Prevent page scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Detect mobile size safely on client-side mount
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Handle ESC key close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ConsultationFormValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      propertyType: "",
      propertySize: "",
      budgetRange: "",
      location: "",
      stylePreference: "",
      message: "",
    },
  });

  // Automatically close (slide down) modal 3.5 seconds after successful submission
  useEffect(() => {
    if (isSubmitSuccessful) {
      const timer = setTimeout(() => {
        onClose();
        reset();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [isSubmitSuccessful, onClose, reset]);

  const onSubmit = async (data: ConsultationFormValues) => {
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Consultation Request Submitted:", data);
  };

  const handleWhatsAppChat = () => {
    const phoneNumber = "1234567890"; // Sample phone number
    const text = encodeURIComponent(
      "Hello Luxe Interiors, I am interested in booking an interior design consultation."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={
              isMobile
                ? { y: "100%", opacity: 1 }
                : { y: 50, opacity: 0, scale: 0.98 }
            }
            animate={{
              y: 0,
              opacity: 1,
              scale: 1,
            }}
            exit={
              isMobile
                ? { y: "100%", opacity: 1 }
                : { y: 60, opacity: 0, scale: 0.97 }
            }
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="relative w-full max-w-[650px] bg-background text-foreground shadow-2xl overflow-y-auto flex flex-col z-10
              rounded-t-2xl md:rounded-2xl md:max-h-[90vh] md:border md:border-accent/20
              h-[92vh] md:h-auto max-h-screen"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 text-foreground/60 hover:text-accent transition-colors z-20"
              aria-label="Close modal"
            >
              <X size={24} />
            </button>

            {/* Modal Body */}
            <div className="p-6 md:p-10 flex-1">
              <div className="mb-6 md:mb-8 text-center max-w-[480px] mx-auto">
                <span className="text-xs uppercase tracking-[0.25em] text-accent font-medium">Bespoke Spaces</span>
                <h2 className="text-3xl md:text-4xl font-serif mt-2 mb-3 font-light leading-tight">
                  Book A Design Consultation
                </h2>
                <p className="text-sm text-foreground/75 leading-relaxed font-sans">
                  Let us transform your vision into a timeless luxury interior. Fill out your project details below, and our design consultants will contact you within 24 hours.
                </p>
              </div>

              {isSubmitSuccessful ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 px-6 text-center flex flex-col items-center justify-center min-h-[350px]"
                >
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-6">
                    <Check size={36} />
                  </div>
                  <h3 className="text-2xl font-serif font-light mb-3">Consultation Requested</h3>
                  <p className="text-foreground/80 text-sm max-w-[380px] mb-8 leading-relaxed">
                    Thank you. We have received your project overview and will review the specifications. A senior design consultant will reach out to schedule your private call.
                  </p>
                  <button
                    onClick={() => {
                      reset();
                      onClose();
                    }}
                    className="px-8 py-3 bg-accent text-white uppercase text-xs tracking-widest font-medium hover:bg-accent/95 transition-all rounded-sm shadow-md"
                  >
                    Return to Studio
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 md:space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label htmlFor="fullName" className="block text-xs uppercase tracking-wider text-foreground/80 mb-1.5 font-medium">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="John Doe"
                        {...register("fullName")}
                        className={`w-full px-4 py-3 bg-card border ${
                          errors.fullName ? "border-red-500" : "border-accent/20"
                        } focus:border-accent focus:outline-none transition-all rounded-sm text-sm`}
                      />
                      {errors.fullName && (
                        <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label htmlFor="phone" className="block text-xs uppercase tracking-wider text-foreground/80 mb-1.5 font-medium">
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        {...register("phone")}
                        className={`w-full px-4 py-3 bg-card border ${
                          errors.phone ? "border-red-500" : "border-accent/20"
                        } focus:border-accent focus:outline-none transition-all rounded-sm text-sm`}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Email Address */}
                    <div>
                      <label htmlFor="email" className="block text-xs uppercase tracking-wider text-foreground/80 mb-1.5 font-medium">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                        {...register("email")}
                        className={`w-full px-4 py-3 bg-card border ${
                          errors.email ? "border-red-500" : "border-accent/20"
                        } focus:border-accent focus:outline-none transition-all rounded-sm text-sm`}
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
                      )}
                    </div>

                    {/* Property Type */}
                    <div>
                      <label htmlFor="propertyType" className="block text-xs uppercase tracking-wider text-foreground/80 mb-1.5 font-medium">
                        Property Type *
                      </label>
                      <select
                        id="propertyType"
                        {...register("propertyType")}
                        className={`w-full px-4 py-3 bg-card border ${
                          errors.propertyType ? "border-red-500" : "border-accent/20"
                        } focus:border-accent focus:outline-none transition-all rounded-sm text-sm text-foreground/80 appearance-none`}
                        style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%23B89B72\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 9 12 15 18 9\"></polyline></svg>')", backgroundPosition: "right 12px center", backgroundSize: "16px", backgroundRepeat: "no-repeat" }}
                      >
                        <option value="">Select Property Type</option>
                        <option value="Residential Villa">Luxury Villa</option>
                        <option value="Penthouse">Penthouse</option>
                        <option value="Apartment">Modern Apartment</option>
                        <option value="Commercial Space">Commercial / Retail</option>
                        <option value="Office">Corporate Office</option>
                        <option value="Hospitality">Restaurant / Lounge</option>
                      </select>
                      {errors.propertyType && (
                        <p className="text-red-500 text-xs mt-1">{errors.propertyType.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Property Size */}
                    <div>
                      <label htmlFor="propertySize" className="block text-xs uppercase tracking-wider text-foreground/80 mb-1.5 font-medium">
                        Property Size *
                      </label>
                      <input
                        id="propertySize"
                        type="text"
                        placeholder="e.g. 2,500 sq ft"
                        {...register("propertySize")}
                        className={`w-full px-4 py-3 bg-card border ${
                          errors.propertySize ? "border-red-500" : "border-accent/20"
                        } focus:border-accent focus:outline-none transition-all rounded-sm text-sm`}
                      />
                      {errors.propertySize && (
                        <p className="text-red-500 text-xs mt-1">{errors.propertySize.message}</p>
                      )}
                    </div>

                    {/* Budget Range */}
                    <div>
                      <label htmlFor="budgetRange" className="block text-xs uppercase tracking-wider text-foreground/80 mb-1.5 font-medium">
                        Budget Range *
                      </label>
                      <select
                        id="budgetRange"
                        {...register("budgetRange")}
                        className={`w-full px-4 py-3 bg-card border ${
                          errors.budgetRange ? "border-red-500" : "border-accent/20"
                        } focus:border-accent focus:outline-none transition-all rounded-sm text-sm text-foreground/80 appearance-none`}
                        style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%23B89B72\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 9 12 15 18 9\"></polyline></svg>')", backgroundPosition: "right 12px center", backgroundSize: "16px", backgroundRepeat: "no-repeat" }}
                      >
                        <option value="">Select Budget Range</option>
                        <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                        <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                        <option value="$100,000 - $250,000">$100,000 - $250,000</option>
                        <option value="$250,000 - $500,000">$250,000 - $500,000</option>
                        <option value="$500,000+">$500,000+ (Ultra Luxury)</option>
                      </select>
                      {errors.budgetRange && (
                        <p className="text-red-500 text-xs mt-1">{errors.budgetRange.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Project Location */}
                    <div>
                      <label htmlFor="location" className="block text-xs uppercase tracking-wider text-foreground/80 mb-1.5 font-medium">
                        Project Location *
                      </label>
                      <input
                        id="location"
                        type="text"
                        placeholder="e.g. Beverly Hills, CA"
                        {...register("location")}
                        className={`w-full px-4 py-3 bg-card border ${
                          errors.location ? "border-red-500" : "border-accent/20"
                        } focus:border-accent focus:outline-none transition-all rounded-sm text-sm`}
                      />
                      {errors.location && (
                        <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>
                      )}
                    </div>

                    {/* Design Style Preference */}
                    <div>
                      <label htmlFor="stylePreference" className="block text-xs uppercase tracking-wider text-foreground/80 mb-1.5 font-medium">
                        Design Style Preference *
                      </label>
                      <select
                        id="stylePreference"
                        {...register("stylePreference")}
                        className={`w-full px-4 py-3 bg-card border ${
                          errors.stylePreference ? "border-red-500" : "border-accent/20"
                        } focus:border-accent focus:outline-none transition-all rounded-sm text-sm text-foreground/80 appearance-none`}
                        style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"%23B89B72\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"6 9 12 15 18 9\"></polyline></svg>')", backgroundPosition: "right 12px center", backgroundSize: "16px", backgroundRepeat: "no-repeat" }}
                      >
                        <option value="">Select Preferred Style</option>
                        <option value="Warm Minimalism">Warm Minimalism</option>
                        <option value="Modern Classic Luxury">Modern Classic Luxury</option>
                        <option value="Contemporary Editorial">Contemporary Editorial</option>
                        <option value="Organic Modern">Organic Modern</option>
                        <option value="Mid-Century Sophisticated">Mid-Century Sophisticated</option>
                        <option value="Biophilic Luxe">Biophilic Luxe</option>
                      </select>
                      {errors.stylePreference && (
                        <p className="text-red-500 text-xs mt-1">{errors.stylePreference.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-xs uppercase tracking-wider text-foreground/80 mb-1.5 font-medium">
                      Project Details / Message
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Tell us about your space and design goals..."
                      {...register("message")}
                      className={`w-full px-4 py-3 bg-card border ${
                        errors.message ? "border-red-500" : "border-accent/20"
                      } focus:border-accent focus:outline-none transition-all rounded-sm text-sm resize-none`}
                    />
                    {errors.message && (
                      <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 py-4 bg-accent text-white uppercase text-xs tracking-widest font-medium hover:bg-accent/90 transition-all rounded-sm shadow-md flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin -ml-1 mr-3 h-4.5 w-4.5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Processing Request...
                        </span>
                      ) : (
                        "Book Consultation"
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleWhatsAppChat}
                      className="py-4 px-6 border border-accent text-accent hover:bg-accent/5 transition-all rounded-sm uppercase text-xs tracking-widest font-medium flex items-center justify-center gap-2"
                    >
                      <MessageSquare size={16} />
                      Chat on WhatsApp
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
