import * as React from "react";
import { useState, useEffect } from "react";
import {
  Menu,
  X,
  ArrowRight,
  MessageSquareText,
  Sun,
  Moon,
} from "lucide-react";

import { BRAND_CONFIG } from "../data";
import { useRouter } from "../lib/router";

import peerlynkIcon from "../../assets/images/peerlynk-icon.png";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

export default function Navbar({
  theme,
  onToggleTheme,
}: NavbarProps) {
  const { path, navigate } = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Home", url: "/" },
    { label: "Services", url: "/services" },
    { label: "Work", url: "/work" },
    { label: "Team", url: "/team" },
    { label: "Technologies", url: "/technologies" },
    { label: "Process", url: "/process" },
    { label: "FAQ", url: "/faq" },
    { label: "Contact", url: "/contact" },
  ];

  const handleNavClick = (url: string) => {
    setIsOpen(false);
    navigate(url);
  };

  const isActive = (itemUrl: string) => {
    if (itemUrl === "/") return path === "/";
    return path.startsWith(itemUrl);
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? theme === "dark"
            ? "bg-brand-dark/85 backdrop-blur-xl border-b border-white/5 py-4 shadow-2xl"
            : "bg-white/90 backdrop-blur-xl border-b border-slate-200 py-4 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between">
        {/* ======================= */}
        {/* LOGO */}
        {/* ======================= */}

        <button
          onClick={() => handleNavClick("/")}
          className="group flex items-center gap-3 cursor-pointer text-left"
          id="nav-logo-btn"
        >
          {/* Logo Container */}
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple blur-xl opacity-30 group-hover:opacity-50 transition-all duration-300" />

            {/* Main Box */}
            <div
              className={`relative w-12 h-12 rounded-2xl border overflow-hidden flex items-center justify-center transition-all duration-300 ${
                theme === "dark"
                  ? "bg-brand-darker border-white/10"
                  : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <img
                src={peerlynkIcon}
                alt="peerlynk"
                className="w-8 h-8 object-contain"
              />
            </div>
          </div>

          {/* Brand Text */}
          <div className="text-left leading-tight">
            <div
              className={`font-display font-black text-xl tracking-tight transition-colors duration-300 flex items-center gap-2 ${
                theme === "dark"
                  ? "text-white group-hover:text-brand-cyan"
                  : "text-slate-900 group-hover:text-brand-cyan"
              }`}
            >
              <span>{BRAND_CONFIG.name}</span>

              <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-pulse" />
            </div>

            <div
              className={`font-mono text-[9px] tracking-[0.25em] uppercase ${
                theme === "dark"
                  ? "text-gray-500"
                  : "text-slate-400"
              }`}
            >
              {BRAND_CONFIG.domain}
            </div>
          </div>
        </button>

        {/* ======================= */}
        {/* DESKTOP NAV */}
        {/* ======================= */}

        <nav
          className={`hidden lg:flex items-center gap-1 rounded-full p-1.5 border transition-all duration-300 ${
            theme === "dark"
              ? "bg-white/5 border-white/5"
              : "bg-slate-200/50 border-slate-200"
          }`}
          id="nav-desktop-menu"
        >
          {menuItems.map((item) => (
            <button
              key={item.url}
              onClick={() => handleNavClick(item.url)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
                isActive(item.url)
                  ? theme === "dark"
                    ? "bg-gradient-to-r from-brand-blue/20 to-brand-cyan/20 text-white border border-white/10 shadow-sm"
                    : "bg-white text-slate-950 border border-slate-300 shadow-sm"
                  : theme === "dark"
                  ? "text-gray-400 hover:text-white"
                  : "text-slate-600 hover:text-slate-950"
              }`}
              id={`nav-link-${item.url.replace("/", "root")}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* ======================= */}
        {/* DESKTOP ACTIONS */}
        {/* ======================= */}

        <div className="hidden lg:flex items-center gap-4">
          {/* THEME */}
          <button
            onClick={onToggleTheme}
            className={`relative flex items-center justify-center w-11 h-11 rounded-xl border overflow-hidden transition-all duration-300 ${
              theme === "dark"
                ? "bg-white/5 border-white/10 text-brand-cyan hover:bg-white/10"
                : "bg-slate-100 border-slate-200 text-amber-500 hover:bg-slate-200"
            }`}
            id="nav-theme-toggle"
          >
            <div className="relative w-5 h-5 flex items-center justify-center">
              <Sun
                className={`absolute w-5 h-5 transition-all duration-500 ${
                  theme === "light"
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-0 rotate-90 opacity-0"
                }`}
              />

              <Moon
                className={`absolute w-5 h-5 transition-all duration-500 ${
                  theme === "dark"
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-0 -rotate-90 opacity-0"
                }`}
              />
            </div>
          </button>

          {/* CTA */}
          <button
            onClick={() => handleNavClick("/contact")}
            className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple p-[1px]"
            id="nav-cta-contact"
          >
            <span
              className={`relative flex items-center gap-2 rounded-[11px] px-5 py-2.5 text-sm font-bold transition-all duration-300 ${
                theme === "dark"
                  ? "bg-brand-dark text-white group-hover:bg-transparent"
                  : "bg-slate-900 text-white group-hover:bg-transparent"
              }`}
            >
              <span>Start a Project</span>

              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </button>
        </div>

        {/* ======================= */}
        {/* MOBILE ACTIONS */}
        {/* ======================= */}

        <div className="flex lg:hidden items-center gap-2">
          {/* THEME */}
          <button
            onClick={onToggleTheme}
            className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all duration-300 ${
              theme === "dark"
                ? "bg-white/5 border-white/10 text-brand-cyan hover:bg-white/10"
                : "bg-slate-100 border-slate-200 text-amber-500 hover:bg-slate-200"
            }`}
            id="nav-theme-toggle-mobile"
          >
            <div className="relative w-5 h-5 flex items-center justify-center">
              <Sun
                className={`absolute w-5 h-5 transition-all duration-500 ${
                  theme === "light"
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-0 rotate-90 opacity-0"
                }`}
              />

              <Moon
                className={`absolute w-5 h-5 transition-all duration-500 ${
                  theme === "dark"
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-0 -rotate-90 opacity-0"
                }`}
              />
            </div>
          </button>

          {/* MENU */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all duration-300 ${
              theme === "dark"
                ? "bg-white/5 border-white/10 text-gray-300 hover:text-white"
                : "bg-white border-slate-200 text-slate-700 hover:text-slate-950"
            }`}
            aria-label="Toggle Menu"
            id="nav-hamburger-btn"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* ======================= */}
      {/* MOBILE DRAWER */}
      {/* ======================= */}

      {isOpen && (
        <div
          className={`lg:hidden absolute top-full left-0 right-0 border-b backdrop-blur-2xl px-6 py-6 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300 ${
            theme === "dark"
              ? "bg-brand-dark/95 border-white/5"
              : "bg-white/95 border-slate-200"
          }`}
          id="nav-mobile-drawer"
        >
          <div className="flex flex-col gap-3">
            <div
              className={`pb-3 border-b font-mono text-[10px] tracking-[0.25em] uppercase ${
                theme === "dark"
                  ? "text-gray-500 border-white/5"
                  : "text-slate-400 border-slate-200"
              }`}
            >
              Launch Menu Nav Space
            </div>

            {menuItems.map((item) => (
              <button
                key={item.url}
                onClick={() => handleNavClick(item.url)}
                className={`group flex items-center justify-between rounded-xl px-4 py-3 text-left text-base font-semibold transition-all duration-300 ${
                  isActive(item.url)
                    ? theme === "dark"
                      ? "bg-gradient-to-r from-brand-blue/15 to-brand-cyan/15 text-brand-cyan border-l-2 border-brand-cyan"
                      : "bg-slate-100 text-brand-blue border-l-2 border-brand-blue"
                    : theme === "dark"
                    ? "text-gray-300 hover:bg-white/5 hover:text-white"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                <span>{item.label}</span>

                <ArrowRight
                  className={`w-4 h-4 transition-all duration-300 ${
                    isActive(item.url)
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                  }`}
                />
              </button>
            ))}

            {/* CTA */}
            <div
              className={`mt-4 pt-4 border-t ${
                theme === "dark"
                  ? "border-white/5"
                  : "border-slate-200"
              }`}
            >
              <button
                onClick={() => {
                  setIsOpen(false);
                  navigate("/contact");
                }}
                className="w-full bg-gradient-to-r from-brand-cyan via-brand-blue to-brand-purple text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-xl shadow-brand-blue/20"
                id="nav-mobile-cta"
              >
                <MessageSquareText className="w-4 h-4 animate-bounce" />

                <span>Start Project Direct</span>
              </button>

              <div
                className={`mt-4 text-center font-mono text-[11px] ${
                  theme === "dark"
                    ? "text-gray-500"
                    : "text-slate-500"
                }`}
              >
                labs@peerlynk.com • +91 7599865700
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}