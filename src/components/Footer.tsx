import * as React from "react";
import { useState } from "react";
import { BRAND_CONFIG } from "../data";
import peerlynkIcon from "../../assets/images/peerlynk-icon.png";

import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ChevronRight,
  Shield,
  Sparkles,
  Github,
  Linkedin,
  Instagram,
  Twitter,
  MessageCircle,
  ArrowRight,
  Zap,
  Sun,
  Moon,
  Cpu,
} from "lucide-react";

import { motion } from "motion/react";

interface FooterProps {
  onNavClick: (sectionId: string) => void;
  theme: "dark" | "light";
  onToggleTheme?: () => void;
}

export default function Footer({
  onNavClick,
  theme,
  onToggleTheme,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleStartProject = () => {
    onNavClick("contact");
  };

  const companyLinks = [
    { label: "Home Base", id: "home" },
    { label: "Our Work", id: "portfolio" },
    { label: "Elite Team", id: "team" },
    { label: "Technologies", id: "technologies" },
    { label: "Process Sprints", id: "process" },
    { label: "FAQs Desk", id: "faq" },
    { label: "Contact Us", id: "contact" },
  ];

  const studioServices = [
    { label: "Website Development", id: "services" },
    { label: "Mobile App Development", id: "services" },
    { label: "Full Stack Platforms", id: "services" },
    { label: "Dashboard Systems", id: "services" },
    { label: "AI Integrations", id: "services" },
    { label: "UI/UX Design", id: "services" },
    { label: "Bug Fixing & Upgrades", id: "services" },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(BRAND_CONFIG.email);
    setCopiedEmail(true);

    setTimeout(() => {
      setCopiedEmail(false);
    }, 2000);
  };

  const handleCtaMouseMove = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section className="relative w-full overflow-hidden" id="footer-section">
      {/* ============================= */}
      {/* CTA SECTION */}
      {/* ============================= */}

      <div className="relative z-10 max-w-[92rem] mx-auto px-4 sm:px-6 lg:px-12 pt-10 sm:pt-16">
        <motion.div
          onMouseMove={handleCtaMouseMove}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className={`relative overflow-hidden rounded-[2rem] border p-6 sm:p-10 lg:p-16 transition-all duration-500 ${
            theme === "dark"
              ? "bg-gradient-to-b from-brand-dark/80 to-brand-darker/95 border-white/5"
              : "bg-white border-slate-200 shadow-xl shadow-slate-200/40"
          }`}
        >
          {/* Glow */}
          {theme === "dark" && (
            <>
              <div
                className="absolute w-[450px] h-[450px] rounded-full blur-[100px] opacity-20 pointer-events-none"
                style={{
                  top: `${coords.y - 225}px`,
                  left: `${coords.x - 225}px`,
                  background:
                    "radial-gradient(circle, #06b6d4 0%, #8b5cf6 65%, transparent 100%)",
                }}
              />

              <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-purple/10 rounded-full blur-3xl" />
            </>
          )}

          {/* Grid */}
          <div
            className={`absolute inset-0 bg-[linear-gradient(to_right,rgba(120,120,120,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,120,120,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] ${
              theme === "dark" ? "opacity-100" : "opacity-40"
            }`}
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 ${
                theme === "dark"
                  ? "bg-brand-cyan/10 border-brand-cyan/20 text-brand-cyan"
                  : "bg-brand-cyan/5 border-brand-cyan/10 text-brand-blue"
              }`}
            >
              <Sparkles className="w-4 h-4 animate-pulse" />

              <span className="font-mono text-[10px] tracking-[0.2em] uppercase font-black">
                LEAP INTO NEXT-GEN SPACES
              </span>
            </div>

            <h2
              className={`mt-6 text-3xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight ${
                theme === "dark" ? "text-white" : "text-slate-900"
              }`}
            >
              Ready to Build <br />
              <span className="bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple bg-clip-text text-transparent">
                Something Modern?
              </span>
            </h2>

            <p
              className={`mt-6 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed ${
                theme === "dark"
                  ? "text-gray-400"
                  : "text-slate-600 font-medium"
              }`}
            >
              Let’s create scalable websites, apps, dashboards, and premium
              digital products together using modern technologies and elite
              engineering systems.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleStartProject}
                className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple px-8 py-4 font-bold text-white shadow-xl"
              >
                <span>Start a Project</span>

                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavClick("contact")}
                className={`rounded-xl border px-8 py-4 font-bold transition-all duration-300 ${
                  theme === "dark"
                    ? "bg-white/5 border-white/10 text-white hover:bg-white/10"
                    : "bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200"
                }`}
              >
                Contact Us
              </motion.button>
            </div>

            <div
              className={`mt-6 flex items-center gap-2 font-mono text-[10px] font-bold tracking-wide ${
                theme === "dark" ? "text-gray-500" : "text-slate-500"
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />

              <span>
                COMMUNICATION HANDSHAKE COMPLETED • SYSTEMS OPERATIONAL
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ============================= */}
      {/* MAIN FOOTER */}
      {/* ============================= */}

      <footer
        className={`relative mt-16 border-t transition-all duration-500 ${
          theme === "dark"
            ? "bg-brand-darker border-white/5"
            : "bg-slate-50 border-slate-200"
        }`}
      >
        {/* Glow */}
        {theme === "dark" && (
          <>
            <div className="absolute left-[-10%] top-10 w-[35rem] h-[35rem] rounded-full bg-brand-blue/10 blur-[140px]" />

            <div className="absolute right-[-10%] bottom-0 w-[35rem] h-[35rem] rounded-full bg-brand-purple/10 blur-[140px]" />
          </>
        )}

        {/* Grid */}
        <div
          className={`absolute inset-0 bg-[linear-gradient(to_right,rgba(120,120,120,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,120,120,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] ${
            theme === "dark" ? "opacity-100" : "opacity-40"
          }`}
        />

        <div className="relative z-10 max-w-[92rem] mx-auto px-4 sm:px-6 lg:px-12 py-16">
          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-12">
            {/* BRAND */}
            <div className="xl:col-span-4">
              <button
                onClick={() => onNavClick("home")}
                className="group flex items-center gap-4"
              >
                {/* LOGO */}
                <div className="relative">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple blur-xl opacity-30 group-hover:opacity-50 transition-all duration-300" />

                  <div
                    className={`relative flex items-center justify-center w-16 h-16 rounded-2xl border overflow-hidden ${
                      theme === "dark"
                        ? "bg-brand-darker border-white/10"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <img
                      src={peerlynkIcon}
                      alt="peerlynk"
                      className="w-11 h-11 object-contain"
                    />
                  </div>
                </div>

                <div className="text-left">
                  <div
                    className={`flex items-center gap-2 text-2xl font-black tracking-tight ${
                      theme === "dark"
                        ? "text-white group-hover:text-brand-cyan"
                        : "text-slate-900 group-hover:text-brand-blue"
                    }`}
                  >
                    <span>{BRAND_CONFIG.name}</span>

                    <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                  </div>

                  <div
                    className={`font-mono text-[10px] tracking-[0.25em] uppercase ${
                      theme === "dark"
                        ? "text-gray-500"
                        : "text-slate-400"
                    }`}
                  >
                    {BRAND_CONFIG.domain}
                  </div>
                </div>
              </button>

              <div className="mt-8 space-y-4">
                <p
                  className={`text-sm font-semibold ${
                    theme === "dark"
                      ? "text-gray-200"
                      : "text-slate-800"
                  }`}
                >
                  {BRAND_CONFIG.tagline}
                </p>

                <p
                  className={`text-sm leading-relaxed max-w-md ${
                    theme === "dark"
                      ? "text-gray-400"
                      : "text-slate-600 font-medium"
                  }`}
                >
                  We build modern websites, scalable applications, AI-powered
                  platforms, dashboards, and premium digital experiences with
                  clean engineering architecture.
                </p>
              </div>

              {/* STATUS */}
              <div
                className={`mt-6 inline-flex items-center gap-2 rounded-xl border px-4 py-2 ${
                  theme === "dark"
                    ? "bg-white/5 border-white/5 text-gray-400"
                    : "bg-white border-slate-200 text-slate-600"
                }`}
              >
                <Shield className="w-4 h-4 text-brand-cyan animate-pulse" />

                <span className="font-mono text-[10px] font-black tracking-wider uppercase">
                  SECURE • VERIFIED • MODERN SYSTEMS
                </span>
              </div>

              {/* SOCIAL */}
              <div className="mt-6 flex flex-wrap gap-3">
                {[
                  {
                    icon: Github,
                    link: BRAND_CONFIG.github,
                    label: "GitHub",
                  },
                  {
                    icon: Linkedin,
                    link: BRAND_CONFIG.linkedin,
                    label: "LinkedIn",
                  },
                  {
                    icon: Instagram,
                    link: BRAND_CONFIG.instagram,
                    label: "Instagram",
                  },
                  {
                    icon: Twitter,
                    link: BRAND_CONFIG.x,
                    label: "Twitter",
                  },
                ].map((soc, index) => (
                  <motion.a
                    key={index}
                    href={soc.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -4, scale: 1.08 }}
                    whileTap={{ scale: 0.96 }}
                    className={`flex items-center justify-center w-11 h-11 rounded-xl border transition-all duration-300 ${
                      theme === "dark"
                        ? "bg-white/5 border-white/5 text-gray-400 hover:text-brand-cyan hover:border-brand-cyan/20 hover:bg-brand-cyan/5"
                        : "bg-white border-slate-200 text-slate-600 hover:text-brand-blue"
                    }`}
                  >
                    <soc.icon className="w-4 h-4" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* SERVICES */}
            <div className="xl:col-span-2">
              <h4
                className={`pb-3 border-b font-mono text-[11px] uppercase tracking-[0.25em] font-black ${
                  theme === "dark"
                    ? "text-white/50 border-white/5"
                    : "text-slate-900/60 border-slate-200"
                }`}
              >
                Services
              </h4>

              <ul className="mt-6 space-y-4">
                {studioServices.map((serv, index) => (
                  <li key={index}>
                    <button
                      onClick={() => onNavClick(serv.id)}
                      className={`group flex items-center gap-2 text-sm transition-all duration-300 ${
                        theme === "dark"
                          ? "text-gray-400 hover:text-brand-cyan"
                          : "text-slate-600 hover:text-brand-blue"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan scale-0 group-hover:scale-100 transition-all duration-300" />

                      <span>{serv.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* COMPANY */}
            <div className="xl:col-span-2">
              <h4
                className={`pb-3 border-b font-mono text-[11px] uppercase tracking-[0.25em] font-black ${
                  theme === "dark"
                    ? "text-white/50 border-white/5"
                    : "text-slate-900/60 border-slate-200"
                }`}
              >
                Company
              </h4>

              <ul className="mt-6 space-y-4">
                {companyLinks.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => onNavClick(link.id)}
                      className={`group flex items-center gap-2 text-sm transition-all duration-300 ${
                        theme === "dark"
                          ? "text-gray-400 hover:text-white"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <ChevronRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-brand-cyan" />

                      <span>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT */}
            <div className="xl:col-span-4">
              <h4
                className={`pb-3 border-b font-mono text-[11px] uppercase tracking-[0.25em] font-black ${
                  theme === "dark"
                    ? "text-white/50 border-white/5"
                    : "text-slate-900/60 border-slate-200"
                }`}
              >
                Contact
              </h4>

              <div className="mt-6 space-y-5">
                {/* LOCATION */}
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand-purple mt-1 shrink-0" />

                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black">
                      Location
                    </span>

                    <span
                      className={`text-sm ${
                        theme === "dark"
                          ? "text-gray-300"
                          : "text-slate-700"
                      }`}
                    >
                      {BRAND_CONFIG.location}
                    </span>
                  </div>
                </div>

                {/* PHONE */}
                <a
                  href={`tel:${BRAND_CONFIG.phone.replace(/\s+/g, "")}`}
                  className={`flex items-start gap-3 transition-all duration-300 ${
                    theme === "dark"
                      ? "text-gray-300 hover:text-brand-cyan"
                      : "text-slate-700 hover:text-brand-blue"
                  }`}
                >
                  <Phone className="w-4 h-4 text-brand-cyan mt-1 shrink-0" />

                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black">
                      Phone Support
                    </span>

                    <span className="text-sm">
                      {BRAND_CONFIG.phone}
                    </span>
                  </div>
                </a>

                {/* WHATSAPP DIRECT CHAT CARD */}
                <a
                  href={`https://wa.me/91${BRAND_CONFIG.whatsapp.replace(/\s+/g, "")}?text=Hello%20peerlynk%20labs,%20I%20want%20to%20discuss%20a%20project!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between p-3.5 rounded-2xl border transition-all duration-300 ${
                    theme === "dark"
                      ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 hover:border-emerald-500/40 shadow-lg shadow-emerald-500/5"
                      : "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100 shadow-sm"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-400">
                      <MessageCircle className="w-5 h-5 animate-bounce" />
                    </div>
                    <div className="text-left">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.2em] opacity-80 font-black">
                        Direct WhatsApp Chat
                      </span>
                      <span className="text-sm font-bold tracking-wide">
                        +91 {BRAND_CONFIG.whatsapp}
                      </span>
                    </div>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 font-mono text-[10px] font-black uppercase tracking-wider group-hover:scale-105 transition-transform flex items-center gap-1 shrink-0">
                    <span>Chat Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </a>

                {/* EMAIL */}
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-brand-blue mt-1 shrink-0" />

                  <div className="w-full">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-gray-500 font-black">
                      Business Mail
                    </span>

                    <div className="flex items-center justify-between gap-3 mt-1">
                      <span
                        className={`text-sm break-all ${
                          theme === "dark"
                            ? "text-gray-300"
                            : "text-slate-700"
                        }`}
                      >
                        {BRAND_CONFIG.email}
                      </span>

                      <button
                        onClick={handleCopyEmail}
                        className={`rounded px-2 py-1 text-[10px] font-mono font-bold transition-all ${
                          copiedEmail
                            ? "bg-emerald-500/10 text-emerald-400"
                            : theme === "dark"
                            ? "bg-white/5 text-gray-400 hover:bg-white/10"
                            : "bg-slate-200 text-slate-600 hover:bg-slate-300"
                        }`}
                      >
                        {copiedEmail ? "COPIED" : "COPY"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* CTA BUTTON */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleStartProject}
                className={`group relative overflow-hidden mt-8 flex w-full items-center justify-center gap-2 rounded-2xl border px-6 py-4 font-bold transition-all duration-300 ${
                  theme === "dark"
                    ? "bg-gradient-to-r from-brand-cyan/20 to-brand-purple/20 border-brand-cyan/30 text-white hover:from-brand-cyan/30"
                    : "bg-white border-slate-300 text-slate-800 hover:bg-slate-100"
                }`}
              >
                <div className="absolute inset-x-0 top-0 h-[45%] bg-white/10 blur-[2px]" />

                <Cpu className="w-4 h-4 text-brand-cyan animate-pulse" />

                <span>Start a Project</span>
              </motion.button>
            </div>
          </div>

          {/* BOTTOM */}
          <div className="relative mt-16 border-t border-brand-light pt-8 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent" />

            <div
              className={`text-center lg:text-left font-mono ${
                theme === "dark"
                  ? "text-gray-500"
                  : "text-slate-500"
              }`}
            >
              <p className="text-xs">
                © {currentYear}{" "}
                <span
                  className={`font-bold ${
                    theme === "dark"
                      ? "text-gray-300"
                      : "text-slate-800"
                  }`}
                >
                  {BRAND_CONFIG.name}
                </span>{" "}
                — Engineering Modern Digital Products.
              </p>

              <p className="mt-1 text-[11px] opacity-80">
                Designed & engineered with premium quality by peerlynk labs.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5">
              <div
                className={`flex items-center gap-2 text-[11px] font-mono ${
                  theme === "dark"
                    ? "text-gray-500"
                    : "text-slate-500"
                }`}
              >
                <Globe className="w-4 h-4 text-brand-cyan animate-spin duration-[10000ms]" />

                <span>HQ: New Delhi, India</span>
              </div>

              <div
                className={`hidden sm:block w-[1px] h-4 ${
                  theme === "dark"
                    ? "bg-white/10"
                    : "bg-slate-300"
                }`}
              />

              <div
                className={`flex items-center gap-2 text-[11px] font-mono ${
                  theme === "dark"
                    ? "text-gray-500"
                    : "text-slate-500"
                }`}
              >
                <Zap className="w-4 h-4 text-brand-purple" />

                <span>Modern Systems Pass</span>
              </div>

              {onToggleTheme && (
                <>
                  <div
                    className={`hidden sm:block w-[1px] h-4 ${
                      theme === "dark"
                        ? "bg-white/10"
                        : "bg-slate-300"
                    }`}
                  />

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onToggleTheme}
                    className={`flex items-center justify-center rounded-xl border p-2.5 transition-all ${
                      theme === "dark"
                        ? "bg-white/5 border-white/5 text-brand-cyan hover:bg-white/10"
                        : "bg-white border-slate-300 text-brand-blue hover:bg-slate-100"
                    }`}
                  >
                    {theme === "dark" ? (
                      <Sun className="w-4 h-4 text-yellow-400" />
                    ) : (
                      <Moon className="w-4 h-4 text-indigo-500" />
                    )}
                  </motion.button>
                </>
              )}
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}