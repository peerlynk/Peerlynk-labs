import { useState } from "react";
import { PORTFOLIO_PROJECTS } from "../data";
import { ProjectItem } from "../types";
import { Briefcase, ArrowUpRight, FolderHeart, ShieldCheck, Check, Sparkles, ExternalLink, Globe } from "lucide-react";
import { motion } from "motion/react";

interface PortfolioProps {
  onDiscussProject: (projectName: string, techStack: string[]) => void;
  theme: "dark" | "light";
}

export default function Portfolio({ onDiscussProject, theme }: PortfolioProps) {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  const filters = [
    { key: "all", label: "All Works" },
    { key: "Website Showcase", label: "Websites" },
    { key: "Mobile App Showcase", label: "Mobile Apps" },
    { key: "Dashboard Showcase", label: "Dashboards & IDEs" }
  ];

  const filteredProjects = PORTFOLIO_PROJECTS.filter(project => {
    if (selectedFilter === "all") return true;
    return project.category === selectedFilter;
  });

  const renderProjectMockup = (project: ProjectItem) => {
    const isMobile = project.category === "Mobile App Showcase" || project.id.includes("app");
    const displayUrl = project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, "") : "labs.peerlynk.com";

    if (project.imageUrl) {
      if (isMobile) {
        return (
          <div className="w-full pt-6 px-4 bg-gradient-to-b from-slate-800/10 to-slate-900/5 dark:from-slate-900/40 dark:to-slate-950/10 rounded-t-2xl border-b border-white/5 overflow-hidden flex items-center justify-center min-h-[250px]">
            <div className="w-[180px] sm:w-[210px] mx-auto transition-transform duration-500 group-hover:scale-[1.04] group-hover:-translate-y-1">
              <div className="bg-slate-900 dark:bg-black rounded-t-[32px] px-3 pt-3 border-t-4 border-x-4 border-slate-800 shadow-2xl relative">
                {/* Camera notch */}
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-14 h-3.5 bg-slate-900 dark:bg-black rounded-b-xl z-20 flex items-center justify-center">
                  <div className="w-5 h-1 bg-white/20 rounded-full" />
                </div>
                {/* Screen frame */}
                <div className="aspect-[9/18] bg-slate-950 text-white rounded-t-[20px] overflow-hidden relative border border-slate-900 flex flex-col">
                  <img
                    src={project.imageUrl}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      }

      return (
        <div className="w-full pt-4 px-4 bg-gradient-to-b from-slate-800/10 to-slate-900/5 dark:from-slate-900/40 dark:to-slate-950/10 rounded-t-2xl border-b border-white/5 overflow-hidden flex items-center justify-center min-h-[230px]">
          <div className="w-full max-w-[360px] sm:max-w-[440px] mx-auto transition-transform duration-500 group-hover:scale-[1.03] group-hover:-translate-y-1">
            {/* macOS Browser Chrome */}
            <div className="bg-slate-800/90 dark:bg-slate-950/90 rounded-t-lg px-3 py-2 flex items-center justify-between border-b border-white/5 shadow-md">
              <div className="flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
                <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
                <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
              </div>
              <div className="bg-white/5 rounded px-2.5 py-0.5 text-[9px] font-mono text-gray-300 w-3/5 text-center select-none overflow-hidden text-ellipsis whitespace-nowrap border border-white/5 flex items-center justify-center gap-1">
                <Globe className="w-2.5 h-2.5 text-brand-cyan shrink-0" />
                <span className="truncate">{displayUrl}</span>
              </div>
              <div className="w-4" />
            </div>
            {/* Viewport Image */}
            <div className="aspect-[16/10] bg-slate-950 text-white overflow-hidden relative border-x border-b border-slate-800/80 dark:border-slate-900 shadow-2xl">
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <section id="portfolio" className={`py-24 md:py-32 relative overflow-hidden border-t border-b transition-colors duration-300 ${
      theme === "dark" ? "bg-brand-dark border-white/5" : "bg-slate-100/60 border-slate-200"
    }`}>
      {/* Background glowing gradients - Dark Mode Only */}
      {theme === "dark" && (
        <>
          <div className="absolute top-1/2 left-0 w-[45rem] h-[45rem] rounded-full glow-spot-blue -translate-y-1/2 pointer-events-none z-0 opacity-40 animate-pulse" />
          <div className="absolute bottom-0 right-1/10 w-[35rem] h-[35rem] rounded-full glow-spot-purple pointer-events-none z-0 opacity-20" />
        </>
      )}

      {/* Grid line grid overlay */}
      <div className={`absolute inset-0 bg-[linear-gradient(to_right,rgba(120,120,120,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,120,120,0.012)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0 ${
        theme === "dark" ? "opacity-100" : "opacity-30"
      }`} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Core Header Content */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24 flex flex-col items-center">
          <div className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border mb-4 bg-brand-purple/10 border-brand-purple/20 text-brand-purple`}>
            <FolderHeart className="w-4 h-4 text-brand-purple" />
            <span className="font-mono text-xs font-semibold tracking-wider uppercase">
              Proven Live Digital Products
            </span>
          </div>
          <h2 className={`font-display font-bold text-3xl sm:text-4xl md:text-5xl tracking-tight ${
            theme === "dark" ? "text-white" : "text-slate-900"
          }`}>
            Our Live Work & Products
          </h2>
          <p className={`font-sans text-sm sm:text-base mt-4 leading-relaxed max-w-2xl ${
            theme === "dark" ? "text-gray-400" : "text-slate-600"
          }`}>
            Explore our deployed platforms, Android mobile apps, real-time IDE tools, and e-commerce applications built strictly for modern web, iOS/Android, and high-frequency systems.
          </p>
        </div>

        {/* Portfolio Filters Pill Header */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 sm:mb-16" id="portfolio-filters">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setSelectedFilter(filter.key)}
              className={`px-4.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 border cursor-pointer ${
                selectedFilter === filter.key
                  ? "bg-gradient-to-r from-brand-blue to-brand-cyan text-white border-transparent shadow shadow-brand-blue/15"
                  : theme === "dark"
                    ? "bg-brand-card hover:bg-brand-card-hover text-gray-400 hover:text-white border-white/5"
                    : "bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 border-slate-200 shadow-sm"
              }`}
              id={`portfolio-filter-btn-${filter.key.replace(/\s+/g, "-").toLowerCase()}`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Work Cards Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="portfolio-grid">
          {filteredProjects.map((project) => {
            const isExpanded = expandedProject === project.id;
            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                key={project.id}
                className={`group rounded-2xl border overflow-hidden transition-all duration-300 flex flex-col justify-between ${
                  theme === "dark"
                    ? "glass-effect border-white/5 hover:border-brand-cyan/20 bg-brand-card/20 shadow-2xl shadow-black/10"
                    : "bg-white border-slate-200 shadow-md hover:border-slate-300/80 shadow-slate-100"
                }`}
                id={`project-card-${project.id}`}
              >
                {/* Upper Image/Mockup Area */}
                <div className="relative">
                  {/* Flagship Product Badge */}
                  {(project.id === "peerlynk-app" ||
                    project.id === "peerlynk-website" ||
                    project.id === "cravenutri-website" ||
                    project.id === "cravenutri-app") && (
                    <div className="absolute top-2.5 left-2.5 z-20 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 px-2.5 py-1 rounded-lg font-mono text-[9px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-slate-950 animate-pulse" />
                      <span>FLAGSHIP WORK</span>
                    </div>
                  )}

                  {renderProjectMockup(project)}
                  
                  {/* Subtle overlay indicator on hover */}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute top-2.5 right-2.5 z-20 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-brand-cyan/30 font-mono text-[9px] uppercase tracking-wider text-brand-cyan opacity-0 group-hover:opacity-100 transition-all flex items-center space-x-1 hover:bg-brand-cyan hover:text-black font-bold"
                    >
                      <span>Visit Live</span>
                      <ExternalLink className="w-3 h-3 ml-0.5" />
                    </a>
                  )}
                </div>
                
                {/* Lower Information Area */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Category & badge info */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
                      <div className="flex items-center space-x-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan" />
                        <span className={`font-mono text-[9px] uppercase font-bold tracking-wider ${
                          theme === "dark" ? "text-gray-400" : "text-slate-500"
                        }`}>
                          {project.clientType}
                        </span>
                      </div>

                      <div className={`font-mono text-[8px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border ${
                        theme === "dark"
                          ? "bg-brand-cyan/10 border-brand-cyan/20 text-brand-cyan"
                          : "bg-brand-cyan/5 border-brand-cyan/15 text-brand-blue"
                      }`}>
                        {project.category.replace(" Showcase", "")}
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className={`font-display font-bold text-xl transition-colors ${
                      theme === "dark" ? "text-white group-hover:text-brand-cyan" : "text-slate-900 group-hover:text-brand-blue"
                    }`}>
                      {project.name}
                    </h3>
                    
                    {/* Description */}
                    <p className={`font-sans text-xs sm:text-sm mt-2 leading-relaxed ${
                      theme === "dark" ? "text-gray-300" : "text-slate-600 font-medium"
                    }`}>
                      {project.description}
                    </p>

                    {/* Specifications expansion toggle */}
                    <button
                      onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                      className={`font-mono text-[10px] hover:text-brand-cyan mt-3.5 transition-colors flex items-center space-x-1 cursor-pointer focus:outline-none font-bold uppercase tracking-wider ${
                        theme === "dark" ? "text-brand-purple" : "text-brand-blue hover:text-brand-cyan"
                      }`}
                      id={`project-expand-${project.id}`}
                    >
                      <span>{isExpanded ? "[-] Hide system specs" : "[+] Read engineering details"}</span>
                    </button>

                    {isExpanded && (
                      <div className={`mt-3 p-3.5 rounded-xl border animate-in fade-in slide-in-from-top-1 duration-200 text-left ${
                        theme === "dark"
                          ? "bg-brand-darker/80 border-white/5"
                          : "bg-slate-100 border-slate-200/80 shadow-inner"
                      }`}>
                        <div className={`font-mono text-[8px] uppercase tracking-widest mb-1.5 font-bold ${
                          theme === "dark" ? "text-gray-500" : "text-slate-400"
                        }`}>
                          Architectural Specifications
                        </div>
                        <p className={`font-sans text-xs leading-relaxed ${
                          theme === "dark" ? "text-gray-300" : "text-slate-700"
                        }`}>
                          {project.detailedDescription}
                        </p>
                        <div className="mt-3.5 flex items-center space-x-1.5 text-[9px] text-brand-cyan font-mono font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                          <span>Status: {project.duration}</span>
                        </div>
                      </div>
                    )}

                    {/* Tech stack tags */}
                    <div className={`flex flex-wrap gap-1.5 mt-5 pt-4.5 border-t ${
                      theme === "dark" ? "border-white/5" : "border-slate-100"
                    }`}>
                      {project.techStack.map(tech => (
                        <span key={tech} className={`font-mono text-[9px] border rounded px-2 py-0.5 ${
                          theme === "dark"
                            ? "bg-white/5 border-white/5 text-gray-300"
                            : "bg-slate-50 border-slate-200 text-slate-700 font-medium"
                        }`}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Impact Outcomes Grid */}
                  <div className="mt-6">
                    <div className={`font-mono text-[9px] uppercase tracking-widest pl-1 mb-2.5 font-bold ${
                      theme === "dark" ? "text-gray-500" : "text-slate-400"
                    }`}>
                      Validated Operational Impact
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2">
                      {project.metrics.map((metric, idx) => (
                        <div key={idx} className={`p-2.5 rounded-xl border text-center flex flex-col justify-center ${
                          theme === "dark"
                            ? "bg-brand-darker/40 border-white/5"
                            : "bg-slate-50 border-slate-200"
                        }`}>
                          <div className={`font-display font-extrabold text-sm sm:text-base leading-none ${
                            theme === "dark" ? "text-white" : "text-slate-900"
                          }`}>
                            {metric.value}
                          </div>
                          <div className={`font-sans text-[8px] mt-1.5 leading-tight ${
                            theme === "dark" ? "text-gray-400" : "text-slate-500"
                          }`}>
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card footer live link & discuss button */}
                <div className={`p-5 border-t flex flex-wrap items-center justify-between gap-3 ${
                  theme === "dark"
                    ? "bg-brand-darker/35 border-white/5"
                    : "bg-slate-50 border-slate-200"
                }`}>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center space-x-1.5 font-mono text-[10px] uppercase font-bold tracking-tight px-3 py-1.5 rounded-lg border transition-all ${
                        theme === "dark"
                          ? "bg-brand-cyan/10 border-brand-cyan/30 text-brand-cyan hover:bg-brand-cyan hover:text-black"
                          : "bg-brand-blue/10 border-brand-blue/30 text-brand-blue hover:bg-brand-blue hover:text-white"
                      }`}
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      <span>{project.id.includes("app") ? "Play Store App" : "Live Project"}</span>
                    </a>
                  ) : (
                    <div className={`flex items-center space-x-1.5 font-mono text-[10px] uppercase font-bold tracking-tight ${
                      theme === "dark" ? "text-brand-cyan" : "text-brand-blue"
                    }`}>
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      <span>{project.result}</span>
                    </div>
                  )}

                  <button
                    onClick={() => onDiscussProject(project.name, project.techStack)}
                    className={`font-mono text-[10px] font-bold uppercase hover:text-brand-cyan transition-colors flex items-center space-x-1 tracking-wider cursor-pointer group/btn ${
                      theme === "dark" ? "text-white" : "text-slate-700 hover:text-brand-blue"
                    }`}
                    id={`project-discuss-${project.id}`}
                  >
                    <span>Build Similar</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Product Eng Pledging Info Box */}
        <div className={`mt-16 border rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-6 relative z-10 transition-all duration-300 ${
          theme === "dark"
            ? "bg-gradient-to-tr from-brand-cyan/5 to-transparent border-brand-cyan/15"
            : "bg-slate-50 border-slate-200 shadow-sm"
        }`} id="portfolio-banner">
          <div className="flex items-center space-x-4 text-left">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-brand-cyan/10 text-brand-cyan`}>
              <Briefcase className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <div className={`font-display font-semibold text-base ${theme === "dark" ? "text-white" : "text-slate-900"}`}>
                Zero Visual Compromise Delivery Model
              </div>
              <p className={`font-sans text-xs mt-1 max-w-xl ${theme === "dark" ? "text-gray-400" : "text-slate-600"}`}>
                We don't use dated layouts, bloated templates, or sluggish third-party widget tools. peerlynk labs is a premium bespoke visual engineering studio shipping responsive client codebases and cloud-native databases on custom-scoped commitments.
              </p>
            </div>
          </div>
          <div className={`font-mono text-[9px] uppercase tracking-widest font-bold px-3 py-1.5 rounded-lg border shrink-0 ${
            theme === "dark"
              ? "text-brand-cyan bg-brand-cyan/10 border-brand-cyan/20"
              : "text-brand-blue bg-brand-blue/10 border-brand-blue/20"
          }`}>
            PROJECT-BASED ENGAGEMENT MODEL
          </div>
        </div>

      </div>
    </section>
  );
}

