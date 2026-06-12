"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Clock,
  Compass,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Send,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Sparkles,
} from "lucide-react";
import ConsultationModal from "@/components/ConsultationModal";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import FloatingActions from "@/components/FloatingActions";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeProjectFilter, setActiveProjectFilter] = useState("all");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // Statistics Data
  const stats = [
    { value: "20+", label: "Years of Experience", description: "Refining luxury living since 2006" },
    { value: "250+", label: "Projects Completed", description: "Bespoke residential & commercial" },
    { value: "98%", label: "Client Satisfaction", description: "Voted premium design consultancy" },
    { value: "20+", label: "Design Awards", description: "Recognized for spatial elegance" },
  ];

  // Expertise Data
  const expertise = [
    {
      title: "Residential Design",
      image: "/images/expertise_residential.png",
      description: "Timeless private residences tailored to your daily rhythms and personal narrative.",
    },
    {
      title: "Commercial Design",
      image: "/images/expertise_commercial.png",
      description: "Sophisticated retail showrooms, luxury boutiques, and premium corporate lounges.",
    },
    {
      title: "Renovation",
      image: "/images/expertise_renovation.png",
      description: "Complete architectural transformations preserving structural integrity while modernizing layouts.",
    },
    {
      title: "Styling & Decor",
      image: "/images/expertise_styling.png",
      description: "Curated styling, bespoke furniture procurement, art consulting, and final layer detailing.",
    },
  ];

  // Projects Data
  const projects = [
    {
      id: 1,
      title: "Modern Minimalist Villa",
      category: "villas",
      location: "Dubai, UAE",
      image: "/images/project_villa.png",
      description: "An expansive light-filled sanctuary featuring structural travertine stone and a seamless connection to the pool oasis."
    },
    {
      id: 2,
      title: "Neutral Harmony Apartment",
      category: "apartments",
      location: "London, UK",
      image: "/images/project_apartment.png",
      description: "A warm minimalist urban flat prioritizing oak joinery, tactile linens, and space optimization."
    },
    {
      id: 3,
      title: "Skyline Oasis Penthouse",
      category: "penthouses",
      location: "New York, USA",
      image: "/images/project_penthouse.png",
      description: "An ultra-luxury high-rise penthouse featuring custom marble fireplaces, a private bar lounge, and panoramic skyline views."
    },
    {
      id: 4,
      title: "Executive Partners Office",
      category: "commercial",
      location: "Paris, France",
      image: "/images/project_commercial.png",
      description: "A premium corporate boardroom and executive office suite detailed with walnut paneling and fine leather."
    },
  ];

  const filteredProjects = activeProjectFilter === "all"
    ? projects
    : projects.filter((p) => p.category === activeProjectFilter);

  // Design Process Data
  const processes = [
    {
      num: "01",
      title: "Research",
      description: "We understand your lifestyle, spatial needs, aesthetics preferences, and analyze site constraints.",
    },
    {
      num: "02",
      title: "Planning",
      description: "Developing detailed space layouts, custom furniture flows, and establishing project scopes.",
    },
    {
      num: "03",
      title: "Concept Design",
      description: "Curating mood boards, selecting materiality palettes, creating high-fidelity 3D renderings.",
    },
    {
      num: "04",
      title: "Development",
      description: "Drafting technical drawings, procuring materials, and coordinating fabrication and scheduling.",
    },
    {
      num: "05",
      title: "Project Launch",
      description: "On-site styling, execution oversight, and handover of your pristine, fully-furnished space.",
    },
  ];

  // Why Choose Us Data
  const benefits = [
    {
      icon: <Compass className="text-accent w-6 h-6" />,
      title: "Tailored Designs",
      description: "We reject copy-paste solutions. Every layout, curve, and textile is chosen specifically for your lifestyle."
    },
    {
      icon: <Sparkles className="text-accent w-6 h-6" />,
      title: "Premium Materials",
      description: "Access to an exclusive network of international marble quarries, artisanal wood carvers, and textile mills."
    },
    {
      icon: <Award className="text-accent w-6 h-6" />,
      title: "Expert Designers",
      description: "Led by internationally recognized architects and interior designers with decades of high-end experience."
    },
    {
      icon: <Clock className="text-accent w-6 h-6" />,
      title: "Transparent Process",
      description: "Detailed budget breakdowns, clear timelines, and real-time portal access to watch procurement updates."
    },
    {
      icon: <ShieldCheck className="text-accent w-6 h-6" />,
      title: "End-to-End Support",
      description: "From structural spatial drafts to final flower vase staging. We handle everything so you only need to approve."
    }
  ];

  // Testimonials Data
  const testimonials = [
    {
      quote: "Luxe Interiors completely redefined how we experience our home. Their attention to lighting and tactile materials created a sanctuary we never want to leave. Absolute professionals.",
      name: "Victoria & Robert Sterling",
      location: "Beverly Hills Residence"
    },
    {
      quote: "We hired them to design our flagship fashion showroom. The travertine details and curved walls have drawn countless compliments from clients. Timeless, modern, and highly functional.",
      name: "Alexander Mercer",
      location: "Mercer Haute Couture"
    },
    {
      quote: "Their transparent process saved us months of stress. The project was completed on budget, and the final styling surpassed our wildest expectations. Highly recommend their turnkey package.",
      name: "Helena Rostova",
      location: "Manhattan Penthouse"
    }
  ];

  // FAQ Data
  const faqs = [
    {
      question: "How long does a typical luxury residential design project take?",
      answer: "A complete villa or penthouse project typically takes between 4 to 8 months. This includes research and layout configuration (4-6 weeks), material procurement (8-12 weeks), and on-site build, staging, and handover (6-8 weeks). A detailed timeline is provided at project kickoff."
    },
    {
      question: "What is your consultation fee and how do we begin?",
      answer: "We begin with a complimentary 30-minute introductory phone call to discuss your budget, location, and vision. Following that, we host a comprehensive site visit and design consultation, which is quoted based on location and scope. Tap 'Book Consultation' to schedule your intro call."
    },
    {
      question: "Do you handle the procurement of furniture and fixtures?",
      answer: "Yes, we offer complete end-to-end turnkey services. We handle layout planning, custom millwork drawings, material sourcing, purchasing, logistics, white-glove shipping, installation, and final styling. You benefit from our designer trade pricing with top-tier global showrooms."
    },
    {
      question: "Can you collaborate with our existing general contractor?",
      answer: "Absolutely. We routinely collaborate with client-hired architects, builders, and contractors. We provide full technical CAD sets, lighting grids, millwork specifications, and conduct regular site visits to ensure implementation matches design specs precisely."
    },
    {
      question: "Where do you source your materials and custom furniture?",
      answer: "We source globally. We procure marble directly from Italy, timber from Denmark, custom glass fixtures from Murano, and work with premium local upholstery and joinery workshops to craft bespoke furniture pieces tailored strictly to your project."
    }
  ];

  return (
    <div className="flex-1 flex flex-col relative overflow-x-hidden font-sans bg-background text-foreground">
      
      {/* Header / Navigation */}
      <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b border-accent/10 transition-all">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col">
            <span className="text-xl md:text-2xl font-serif font-light tracking-[0.25em] text-foreground">
              LUXE
            </span>
            <span className="text-[8px] tracking-[0.6em] text-accent font-medium uppercase mt-0.5">
              INTERIORS
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-widest font-medium text-foreground/80">
            <a href="#expertise" className="hover:text-accent transition-colors">Expertise</a>
            <a href="#about" className="hover:text-accent transition-colors">Studio</a>
            <a href="#projects" className="hover:text-accent transition-colors">Projects</a>
            <a href="#before-after" className="hover:text-accent transition-colors">Showcase</a>
            <a href="#process" className="hover:text-accent transition-colors">Process</a>
            <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
          </nav>

          {/* Header CTA */}
          <div className="hidden md:block">
            <button
              onClick={openModal}
              className="py-3 px-6 border border-accent text-accent uppercase text-[10px] tracking-widest font-semibold hover:bg-accent hover:text-white transition-all rounded-sm"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-foreground/80 hover:text-accent transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-20 bg-background border-b border-accent/15 z-30 shadow-xl md:hidden px-6 py-8 flex flex-col gap-6"
          >
            <nav className="flex flex-col gap-5 text-sm uppercase tracking-widest font-medium text-foreground/90">
              <a
                href="#expertise"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-accent transition-colors"
              >
                Expertise
              </a>
              <a
                href="#about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-accent transition-colors"
              >
                Studio
              </a>
              <a
                href="#projects"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-accent transition-colors"
              >
                Projects
              </a>
              <a
                href="#before-after"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-accent transition-colors"
              >
                Showcase
              </a>
              <a
                href="#process"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-accent transition-colors"
              >
                Process
              </a>
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-accent transition-colors"
              >
                Contact
              </a>
            </nav>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openModal();
              }}
              className="py-4 bg-accent text-white uppercase text-xs tracking-widest font-medium hover:bg-accent/90 transition-all rounded-sm text-center shadow-md"
            >
              Book Consultation
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-background">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="lg:col-span-5 flex flex-col justify-center"
            >
              <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-3 block">
                Thoughtful Spaces
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light leading-[1.1] mb-6 text-foreground tracking-tight text-balance">
                Designing Spaces That <span className="font-serif italic text-accent">Inspire</span> Living
              </h1>
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed max-w-[450px] mb-8 font-sans">
                We create timeless, bespoke interiors that blend luxury aesthetics, absolute functionality, and your unique personality to elevate your everyday environment.
              </p>
              
              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={openModal}
                  className="py-4 px-8 bg-accent text-white uppercase text-xs tracking-widest font-semibold hover:bg-accent/90 transition-all rounded-sm shadow-md"
                >
                  Book Consultation
                </button>
                <a
                  href="#projects"
                  className="py-4 px-8 border border-foreground/20 text-foreground uppercase text-xs tracking-widest font-semibold hover:border-accent hover:text-accent transition-all rounded-sm flex items-center justify-center gap-2"
                >
                  Explore Projects
                </a>
              </div>

              {/* Floating Stat Badges on Desktop */}
              <div className="hidden sm:flex items-center gap-6 mt-12 pt-8 border-t border-accent/15">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-accent/5 rounded-full text-accent border border-accent/10">
                    <Award size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-serif font-semibold text-foreground">Award-Winning</h4>
                    <p className="text-[10px] text-foreground/60 uppercase tracking-wider">Spatial Excellence</p>
                  </div>
                </div>
                <div className="w-px h-8 bg-accent/20" />
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-accent/5 rounded-full text-accent border border-accent/10">
                    <Sparkles size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-serif font-semibold text-foreground">100% Bespoke</h4>
                    <p className="text-[10px] text-foreground/60 uppercase tracking-wider">High-End Materials</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Large Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}
              className="lg:col-span-7 relative w-full aspect-[4/3] md:aspect-[16/10] lg:aspect-[16/11] rounded-2xl overflow-hidden shadow-2xl border border-accent/10"
            >
              <Image
                src="/images/hero_interior.png"
                alt="Luxury living room interior design"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-cover transition-transform duration-700 hover:scale-103"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-card py-16 md:py-20 border-y border-accent/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4 divide-y-0 lg:divide-x divide-accent/15">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="text-center lg:px-6 flex flex-col justify-center"
              >
                <span className="text-4xl md:text-5xl font-serif text-accent font-light tracking-tight mb-2">
                  {stat.value}
                </span>
                <h3 className="text-xs uppercase tracking-widest text-foreground font-semibold mb-1">
                  {stat.label}
                </h3>
                <p className="text-[11px] text-foreground/60 leading-relaxed font-sans max-w-[200px] mx-auto">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-20 md:py-28 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          
          {/* Section Header */}
          <div className="text-center max-w-[600px] mx-auto mb-16 md:mb-20">
            <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold block mb-3">Our Expertise</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-foreground mb-4">
              Tailored Designs. Timeless Spaces.
            </h2>
            <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
              We specialize in transforming conceptual visions into luxurious, functional physical forms. Explore our tailored services catalog.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {expertise.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group relative flex flex-col bg-card border border-accent/10 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
              >
                {/* Image Wrap */}
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 300px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-300" />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-serif font-medium text-foreground mb-2 group-hover:text-accent transition-colors">
                      {exp.title}
                    </h3>
                    <p className="text-xs text-foreground/70 leading-relaxed mb-6 font-sans">
                      {exp.description}
                    </p>
                  </div>
                  <button
                    onClick={openModal}
                    className="text-[10px] uppercase tracking-widest text-accent font-semibold flex items-center gap-1.5 hover:gap-2.5 transition-all self-start"
                  >
                    Explore Design Consultation <ArrowRight size={10} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Studio Section */}
      <section id="about" className="py-20 md:py-28 bg-card border-y border-accent/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left side text editorial */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6"
            >
              <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold block mb-3">About Studio</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light mb-6 text-foreground leading-tight text-balance">
                We Believe Luxury is in the details.
              </h2>
              <div className="space-y-5 text-sm md:text-base text-foreground/80 leading-relaxed font-sans">
                <p>
                  Luxe Interiors is a premier interior architecture and consultant studio. Founded with a vision to create elevated environments, we reject generic layouts in favor of curated spaces designed around our clients' unique daily narratives.
                </p>
                <p>
                  We approach design through an editorial lens—balancing large architectural lines, rich tactile textures, soft natural lighting, and curated styling. Whether sketching structural details for a coastal villa or styling rare marble mantles, our devotion to quality craftsmanship remains absolute.
                </p>
                <p className="italic font-serif text-accent text-sm md:text-base mt-2">
                  "Our goal is not simply to design beautiful rooms, but to craft functional works of art that become an anchor for your lifestyle."
                </p>
              </div>

              {/* Founder info */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-accent/15">
                <div>
                  <h4 className="font-serif font-semibold text-foreground text-sm">Rohit Kumar</h4>
                  <p className="text-[10px] text-foreground/50 uppercase tracking-widest">Creative Director & Founder</p>
                </div>
              </div>
            </motion.div>

            {/* Right side split cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {/* Card 1 */}
              <div className="p-8 bg-background border border-accent/10 rounded-xl">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-6">
                  <Compass size={20} />
                </div>
                <h3 className="text-base font-serif font-medium mb-2">Design Philosophy</h3>
                <p className="text-xs text-foreground/70 leading-relaxed font-sans">
                  We blend clean modernist structural grids with organic textures and natural light to form quiet, sophisticated spaces.
                </p>
              </div>

              {/* Card 2 */}
              <div className="p-8 bg-background border border-accent/10 rounded-xl">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-6">
                  <Sparkles size={20} />
                </div>
                <h3 className="text-base font-serif font-medium mb-2">Personalized Approach</h3>
                <p className="text-xs text-foreground/70 leading-relaxed font-sans">
                  Your lifestyle dictates the layout. We analyze how you cook, host, relax, and work to specify custom joinery and spatial flows.
                </p>
              </div>

              {/* Card 3 */}
              <div className="p-8 bg-background border border-accent/10 rounded-xl sm:col-span-2">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent mb-6">
                  <Award size={20} />
                </div>
                <h3 className="text-base font-serif font-medium mb-2">Luxury Experience</h3>
                <p className="text-xs text-foreground/70 leading-relaxed font-sans">
                  Enjoy client portal updates, full material sample boxes shipped to your door, and complete white-glove staging on launch day.
                </p>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Featured Projects Portfolio */}
      <section id="projects" className="py-20 md:py-28 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16">
            <div className="max-w-[500px]">
              <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold block mb-3">Portfolio</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-foreground leading-tight">
                Crafted with Passion. Designed for Life.
              </h2>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 mt-6 md:mt-0 text-[10px] uppercase tracking-widest font-semibold">
              {["all", "villas", "apartments", "penthouses", "commercial"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveProjectFilter(filter)}
                  className={`px-4 py-2 border rounded-sm transition-all ${
                    activeProjectFilter === filter
                      ? "bg-accent text-white border-accent"
                      : "bg-transparent text-foreground/70 border-foreground/15 hover:border-accent hover:text-accent"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="group relative flex flex-col bg-card border border-accent/10 rounded-2xl overflow-hidden shadow-lg"
              >
                {/* Image */}
                <div className="relative w-full aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 600px"
                    className="object-cover transition-transform duration-700 group-hover:scale-103"
                  />
                  <div className="absolute inset-0 bg-black/15 group-hover:bg-black/0 transition-colors duration-500" />
                  
                  {/* Floating location badge */}
                  <span className="absolute top-4 left-4 px-3 py-1 bg-background/95 backdrop-blur-sm text-foreground/80 text-[10px] uppercase tracking-widest font-medium rounded-sm border border-accent/10 shadow-sm z-10">
                    {project.location}
                  </span>
                </div>

                {/* Info Content */}
                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-accent font-semibold block mb-1">
                      {project.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-serif font-light mb-3 text-foreground group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-foreground/75 leading-relaxed mb-6 font-sans">
                      {project.description}
                    </p>
                  </div>
                  <button
                    onClick={openModal}
                    className="py-3 px-6 bg-accent text-white uppercase text-[10px] tracking-widest font-semibold hover:bg-accent/90 transition-all rounded-sm shadow-md align-self-start max-w-max"
                  >
                    Start Your Project
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom View Projects Link */}
          <div className="text-center mt-12 md:mt-16">
            <button
              onClick={openModal}
              className="text-xs uppercase tracking-widest font-bold text-accent hover:text-accent-secondary transition-colors inline-flex items-center gap-2 group"
            >
              Explore Full Design consultation
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

        </div>
      </section>

      {/* Before & After Showcase */}
      <section id="before-after" className="py-20 md:py-28 bg-card border-y border-accent/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold block mb-3">Before & After</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-foreground mb-6 leading-tight">
                Transforming Spaces, Redefining Lives.
              </h2>
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed mb-6 font-sans">
                Drag the slider handle to reveal the dramatic spatial transformation of our living room remodel. We replaced dark, cluttered drywall partitions and worn carpet with open plaster architectural flows, custom integrated oak shelving, a marble fireplace, and floor-to-ceiling garden glazing.
              </p>
              <ul className="space-y-3 mb-8 text-xs md:text-sm text-foreground/75 font-sans">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  Maximized natural light filtration and ceiling depth
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  Procured custom travertine stonework and minimal linen furnishings
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                  Designed bespoke walnut millwork and hidden storage partitions
                </li>
              </ul>
              <button
                onClick={openModal}
                className="py-4 px-8 bg-accent text-white uppercase text-xs tracking-widest font-semibold hover:bg-accent/90 transition-all rounded-sm shadow-md"
              >
                Get Quote
              </button>
            </motion.div>

            {/* Right Comparison Slider */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-7"
            >
              <BeforeAfterSlider
                beforeImage="/images/before_living.png"
                afterImage="/images/after_living.png"
                beforeLabel="Outdated Space"
                afterLabel="Luxe Renovation"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Design Process Section */}
      <section id="process" className="py-20 md:py-28 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="text-center max-w-[600px] mx-auto mb-16 md:mb-20">
            <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold block mb-3">Our Process</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-foreground mb-4">
              A Seamless Journey to Luxury
            </h2>
            <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
              We structure our architectural and interior consulting workflow into five editorial stages to ensure absolute quality, precision, and alignment with your budget.
            </p>
          </div>

          {/* Timeline - Horizontal layout on desktop, Vertical on mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4 relative mt-8">
            
            {/* Connecting line on desktop */}
            <div className="hidden lg:block absolute top-[28px] left-[10%] right-[10%] h-[1px] bg-accent/20 z-0" />

            {processes.map((proc, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center px-4"
              >
                {/* Number Circle */}
                <div className="w-14 h-14 rounded-full bg-card border border-accent/40 flex items-center justify-center text-accent font-serif text-lg font-light mb-6 shadow-md transition-all group hover:border-accent hover:bg-accent/5">
                  {proc.num}
                </div>

                <h3 className="text-lg font-serif font-medium text-foreground mb-2">
                  {proc.title}
                </h3>
                <p className="text-xs text-foreground/70 leading-relaxed max-w-[220px] font-sans">
                  {proc.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-card border-y border-accent/10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold block mb-3">Why Choose Us</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-foreground leading-tight mb-6">
                Uncompromising Standards. Impeccable Detail.
              </h2>
              <p className="text-sm md:text-base text-foreground/80 leading-relaxed mb-8 font-sans">
                Our consultancy is built on the pillars of bespoke craftsmanship, material transparency, and structural precision. We coordinate closely with suppliers, artisans, and contractors worldwide to curate absolute luxury.
              </p>
              <button
                onClick={openModal}
                className="py-4 px-8 bg-accent text-white uppercase text-xs tracking-widest font-semibold hover:bg-accent/90 transition-all rounded-sm shadow-md"
              >
                Start Your Project
              </button>
            </motion.div>

            {/* Right Grid benefits */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              {benefits.map((benefit, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="p-3 bg-background border border-accent/20 rounded-lg shadow-sm self-start">
                    {benefit.icon}
                  </div>
                  <div>
                    <h3 className="text-base font-serif font-medium text-foreground mb-1">
                      {benefit.title}
                    </h3>
                    <p className="text-xs text-foreground/70 leading-relaxed font-sans">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          
          {/* Header */}
          <div className="text-center max-w-[600px] mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold block mb-3">Testimonials</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-foreground mb-4">
              What Our Clients Say
            </h2>
            <p className="text-sm md:text-base text-foreground/75 leading-relaxed">
              Read how we have redefined residential layouts and commercial spaces for discerning clients around the globe.
            </p>
          </div>

          {/* Grid of testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-card border border-accent/10 p-8 rounded-xl shadow-md flex flex-col justify-between min-h-[220px]"
              >
                <p className="text-sm text-foreground/80 leading-relaxed italic font-serif mb-6">
                  "{test.quote}"
                </p>
                <div>
                  <h4 className="font-serif font-medium text-foreground text-sm">
                    {test.name}
                  </h4>
                  <p className="text-[10px] text-accent uppercase tracking-widest mt-0.5">
                    {test.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="py-20 md:py-28 bg-card border-y border-accent/10">
        <div className="max-w-[850px] mx-auto px-6">
          
          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold block mb-3">Frequently Asked Questions</span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-foreground">
              Design Consultations Explained
            </h2>
          </div>

          {/* Accordion list */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = expandedFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-background border border-accent/10 rounded-lg overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => setExpandedFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-serif text-sm md:text-base font-medium text-foreground hover:text-accent transition-colors">
                      {faq.question}
                    </span>
                    <span className="text-accent ml-4 flex-shrink-0">
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-5 text-xs md:text-sm text-foreground/75 leading-relaxed font-sans border-t border-accent/5 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-28 bg-background">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Contact details */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-accent font-semibold block mb-3">Contact</span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-light text-foreground mb-6 leading-tight">
                  Let us create something extraordinary.
                </h2>
                <p className="text-sm md:text-base text-foreground/80 leading-relaxed mb-10 font-sans max-w-[450px]">
                  Ready to elevate your residential or commercial layout? Contact our design showroom in Beverly Hills to schedule a site visit or ask questions about our custom process.
                </p>

                {/* Details list */}
                <div className="space-y-6 text-sm font-sans text-foreground/80">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-card border border-accent/20 text-accent rounded-full shadow-sm">
                      <Phone size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs text-foreground/50 uppercase tracking-wider">Phone Call</h4>
                      <p className="text-sm font-medium text-foreground hover:text-accent transition-colors">+1 (555) 234-5678</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-card border border-accent/20 text-accent rounded-full shadow-sm">
                      <Mail size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs text-foreground/50 uppercase tracking-wider">Email Inquiry</h4>
                      <p className="text-sm font-medium text-foreground hover:text-accent transition-colors">studio@luxeinteriors.com</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-card border border-accent/20 text-accent rounded-full shadow-sm">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs text-foreground/50 uppercase tracking-wider">Design Studio Showroom</h4>
                      <p className="text-sm font-medium text-foreground leading-relaxed">
                        8484 Wilshire Blvd, Suite 500, Beverly Hills, CA 90211
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action */}
              <button
                onClick={openModal}
                className="py-4 px-8 bg-accent text-white uppercase text-xs tracking-widest font-semibold hover:bg-accent/90 transition-all rounded-sm shadow-md max-w-max mt-10"
              >
                Contact Us
              </button>
            </motion.div>

            {/* Custom Styled Google Maps Embed */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-7 h-[350px] md:h-[450px] rounded-2xl overflow-hidden shadow-xl border border-accent/15 relative"
            >
              {/* Stylized dark-sepia Google Maps Iframe */}
              <iframe
                title="Luxe Interiors Studio Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3304.708170669145!2d-118.3776261234394!3d34.0642234169542!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2b9347890ef0d%3A0xe4d31f24d775ab49!2s8484%20Wilshire%20Blvd%2C%20Beverly%20Hills%2C%20CA%2090211!5e0!3m2!1sen!2s!4v1717320000000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(1) contrast(1.1) invert(0.05) sepia(0.2) saturate(0.8)" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-accent/10 pt-16 pb-28 md:pb-16 text-foreground/80 font-sans">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-accent/15">
            {/* Brand */}
            <div className="md:col-span-5 flex flex-col justify-between">
              <div>
                <a href="#" className="flex flex-col mb-4">
                  <span className="text-2xl font-serif font-light tracking-[0.25em] text-foreground">
                    LUXE
                  </span>
                  <span className="text-[9px] tracking-[0.6em] text-accent font-medium uppercase mt-0.5">
                    INTERIORS
                  </span>
                </a>
                <p className="text-xs text-foreground/70 leading-relaxed max-w-[320px] font-sans">
                  Crafting refined spaces that inspire quiet comfort, architectural precision, and bespoke luxury living around the globe.
                </p>
              </div>

              {/* Newsletter form */}
              <div className="mt-8 max-w-[320px]">
                <h4 className="text-xs uppercase tracking-widest font-semibold text-foreground mb-3">
                  Design Insights Newsletter
                </h4>
                <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-3 py-2 bg-background border border-accent/20 focus:border-accent focus:outline-none text-xs rounded-sm text-foreground/80"
                    required
                  />
                  <button
                    type="submit"
                    className="p-2.5 bg-accent text-white hover:bg-accent/90 transition-colors rounded-sm"
                    aria-label="Subscribe"
                  >
                    <Send size={14} />
                  </button>
                </form>
              </div>
            </div>

            {/* Links Column 1 */}
            <div className="md:col-span-2.5">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-foreground mb-4">
                Services
              </h4>
              <ul className="space-y-3.5 text-xs text-foreground/70 font-sans">
                <li><a href="#expertise" className="hover:text-accent transition-colors">Residential Styling</a></li>
                <li><a href="#expertise" className="hover:text-accent transition-colors">Commercial Lounges</a></li>
                <li><a href="#expertise" className="hover:text-accent transition-colors">Spatial Renovations</a></li>
                <li><a href="#expertise" className="hover:text-accent transition-colors">Bespoke Furnishing</a></li>
              </ul>
            </div>

            {/* Links Column 2 */}
            <div className="md:col-span-2.5">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-foreground mb-4">
                Studio
              </h4>
              <ul className="space-y-3.5 text-xs text-foreground/70 font-sans">
                <li><a href="#about" className="hover:text-accent transition-colors">Our Philosophy</a></li>
                <li><a href="#projects" className="hover:text-accent transition-colors">Design Gallery</a></li>
                <li><a href="#process" className="hover:text-accent transition-colors">Design Process</a></li>
                <li><a href="#contact" className="hover:text-accent transition-colors">Get In Touch</a></li>
              </ul>
            </div>

            {/* Links Column 3 */}
            <div className="md:col-span-2.5">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-foreground mb-4">
                Inquiries
              </h4>
              <ul className="space-y-3.5 text-xs text-foreground/70 font-sans">
                <li><button onClick={openModal} className="hover:text-accent transition-colors text-left">Book Consultation</button></li>
                <li><button onClick={openModal} className="hover:text-accent transition-colors text-left font-medium">Footer CTA</button></li>
                <li><a href="https://wa.me/1234567890" target="_blank" className="hover:text-accent transition-colors">WhatsApp Live Chat</a></li>
                <li><a href="#contact" className="hover:text-accent transition-colors">Showroom Address</a></li>
              </ul>
            </div>
          </div>

          {/* Subfooter */}
          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-[11px] text-foreground/60 font-sans gap-4">
            <p>© {new Date().getFullYear()} Luxe Interiors Studio. All Rights Reserved.</p>
            <div className="flex gap-6 uppercase tracking-wider text-[10px] font-medium">
              <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
            </div>
          </div>

        </div>
      </footer>

      {/* Global Consultation Popup Modal */}
      <ConsultationModal isOpen={isModalOpen} onClose={closeModal} />

      {/* Floating CTA & WhatsApp Elements */}
      <FloatingActions onOpenConsultation={openModal} />

    </div>
  );
}
