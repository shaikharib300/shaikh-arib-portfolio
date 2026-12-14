import React, { useState, useEffect } from "react";
import { PORTFOLIO_CONFIG } from "./portfolio.config.js";
import {
  Cloud,
  Terminal,
  GitBranch,
  Code2,
  Database,
  Cpu,
  Layers,
  ShieldCheck,
  ExternalLink,
  Mail,
  MapPin,
  Download,
  Sparkles,
  Menu,
  X,
  ArrowUp,
  CheckCircle2,
  AlertCircle,
  FolderGit2,
  Workflow,
  GraduationCap,
  Award,
  BookOpen,
  Send,
  ChevronLeft,
  ChevronRight,
  Play,
  RotateCcw,
  Eye,
  Info,
  Network,
  FileText,
  Check,
  Copy,
  Sun,
} from "lucide-react";

/**
 * ============================================================================
 * URL & ASSET ENCODING HELPERS
 * ============================================================================
 */
const safeEncodeUrl = (url) => {
  if (!url) return "";
  try {
    return encodeURI(decodeURI(url));
  } catch {
    return encodeURI(url);
  }
};

const ensureExternalProtocol = (url) => {
  if (!url) return "#";
  if (/^(https?:\/\/|mailto:|tel:|#)/i.test(url)) return url;
  return `https://${url}`;
};

/**
 * ============================================================================
 * SUBTLE Y2K CHROME SPARKLE / 4-POINT STAR DECORATION COMPONENT
 * ============================================================================
 */
const Y2KChromeStar = ({ className = "w-5 h-5", color = "#75C9F5" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 1C12.4 7.8 16.2 11.6 23 12C16.2 12.4 12.4 16.2 12 23C11.6 16.2 7.8 12.4 1 12C7.8 11.6 11.6 7.8 12 1Z"
      fill={color}
    />
  </svg>
);

/**
 * ============================================================================
 * AMBIENT Y2K SKY, CLOUDS, ORBIT RINGS & GLOSSY BUBBLES LAYER
 * ============================================================================
 */
const Y2KAmbientAtmosphere = ({ skyMode }) => {
  const isAqua = skyMode === "aqua";

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Base Sky-Blue to Cloud-White Gradient */}
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{
          background: isAqua
            ? "linear-gradient(180deg, #DDF4FF 0%, #EAF8FF 32%, #F4F8FC 68%, #FFFFFF 100%)"
            : "linear-gradient(180deg, #E8F2FF 0%, #F1F2FF 34%, #F4F8FC 68%, #FFFFFF 100%)",
        }}
      />

      {/* Faint Y2K Architectural Blueprint Grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isAqua
            ? "linear-gradient(to right, rgba(140, 185, 216, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(140, 185, 216, 0.16) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(185, 182, 245, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(185, 182, 245, 0.18) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Soft Upper Sky Light Bloom & Delicate Lavender Reflection */}
      <div
        className="absolute -top-32 left-1/4 w-[620px] h-[420px] rounded-full blur-3xl transition-opacity duration-700"
        style={{
          opacity: isAqua ? 0.78 : 0.45,
          background:
            "radial-gradient(circle, rgba(169, 223, 255, 0.68) 0%, rgba(221, 244, 255, 0) 70%)",
        }}
      />
      <div
        className="absolute top-24 right-10 w-[480px] h-[360px] rounded-full blur-3xl transition-opacity duration-700"
        style={{
          opacity: isAqua ? 0.45 : 0.75,
          background:
            "radial-gradient(circle, rgba(185, 182, 245, 0.48) 0%, rgba(234, 248, 255, 0) 72%)",
        }}
      />

      {/* Soft Translucent Horizon Cloud Silhouettes */}
      <svg
        viewBox="0 0 1440 280"
        className="absolute top-12 left-0 w-full h-auto opacity-75"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="softCloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#EAF8FF" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <path
          d="M0,190 C140,145 260,175 390,150 C520,125 630,75 780,105 C930,135 1060,90 1210,120 C1310,140 1390,125 1440,115 L1440,280 L0,280 Z"
          fill="url(#softCloudGrad)"
        />
      </svg>

      {/* Glossy Translucent Aqua Spheres / Bubbles */}
      <div
        className="hidden sm:block absolute top-28 right-[8%] w-20 h-20 rounded-full animate-[y2kFloat_7s_ease-in-out_infinite]"
        style={{
          background:
            "radial-gradient(circle at 30% 28%, rgba(255,255,255,0.95) 0%, rgba(169,223,255,0.45) 45%, rgba(117,201,245,0.22) 78%, rgba(197,217,232,0.5) 100%)",
          boxShadow:
            "inset 0 2px 6px rgba(255,255,255,0.95), 0 10px 25px rgba(140,185,216,0.22)",
          border: "1px solid rgba(255,255,255,0.85)",
        }}
      />
      <div
        className="hidden md:block absolute top-[440px] left-[4%] w-12 h-12 rounded-full animate-[y2kFloat_9s_ease-in-out_infinite_reverse]"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.95) 0%, rgba(185,182,245,0.35) 55%, rgba(169,223,255,0.3) 100%)",
          boxShadow:
            "inset 0 2px 4px rgba(255,255,255,0.9), 0 8px 18px rgba(140,185,216,0.18)",
          border: "1px solid rgba(255,255,255,0.8)",
        }}
      />

      {/* Subtle Chrome Sparkles */}
      <Y2KChromeStar
        className="hidden sm:block absolute top-32 left-[14%] w-5 h-5 opacity-80 animate-pulse"
        color="#75C9F5"
      />
      <Y2KChromeStar
        className="hidden lg:block absolute top-64 right-[45%] w-4 h-4 opacity-70"
        color="#B9B6F5"
      />
    </div>
  );
};

/**
 * ============================================================================
 * CUSTOM BRAND SVG ICONS (AWS, Azure, Terraform, Jenkins, Docker, GitHub, LinkedIn)
 * ============================================================================
 */
const BrandLogo = ({ name, className = "w-5 h-5" }) => {
  switch (name) {
    case "aws":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M6.5 16.2C9.8 18.4 14.3 18.4 17.6 16.2"
            stroke="#E58B19"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M16.2 15.2L18.4 15.9L17.5 18"
            stroke="#E58B19"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 12.5L7.5 6.5L10 12.5M5.8 10.8H9.2M12.2 6.5L13.5 12.5L15 8L16.5 12.5L17.8 6.5"
            stroke="#163B5C"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "azure":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M13.2 4L6.5 17.5H11.2L14.5 10.2L17.8 17.5H20.5L13.2 4Z"
            fill="#1F7BC4"
          />
          <path d="M9.8 7.5L3.5 17.5H8.5L11.2 12.2L9.8 7.5Z" fill="#63BEFA" />
        </svg>
      );
    case "terraform":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path d="M9.2 4.5L14.5 7.5V13.5L9.2 10.5V4.5Z" fill="#6C5CE7" />
          <path d="M15.3 7.5L20.5 4.5V10.5L15.3 13.5V7.5Z" fill="#9D96F2" />
          <path d="M9.2 11.4L14.5 14.4V20.4L9.2 17.4V11.4Z" fill="#6C5CE7" />
          <path d="M3.5 8.1L8.4 10.9V16.8L3.5 14V8.1Z" fill="#4B7BEC" />
        </svg>
      );
    case "jenkins":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" stroke="#3682B8" strokeWidth="1.8" />
          <path
            d="M8.5 15.5L12 12.5L15.5 15.5M12 7.5V12.5"
            stroke="#163B5C"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="7.5" r="1.6" fill="#4AA8E4" />
        </svg>
      );
    case "docker":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect x="4" y="10" width="3" height="2.5" rx="0.4" fill="#3B9AE1" />
          <rect x="7.8" y="10" width="3" height="2.5" rx="0.4" fill="#3B9AE1" />
          <rect
            x="11.6"
            y="10"
            width="3"
            height="2.5"
            rx="0.4"
            fill="#3B9AE1"
          />
          <rect
            x="7.8"
            y="6.8"
            width="3"
            height="2.5"
            rx="0.4"
            fill="#75C9F5"
          />
          <rect
            x="11.6"
            y="6.8"
            width="3"
            height="2.5"
            rx="0.4"
            fill="#75C9F5"
          />
          <path
            d="M2.5 13.5H18.5C19.8 13.5 21 12.6 21.5 11.5C20.5 11.2 19.5 11.3 18.8 11.8C18.5 10.8 17.8 10 17 9.6C16.4 10.5 16.3 11.6 16.6 12.5H2.5C2.5 16.5 5.8 19 10.5 19C15.5 19 18.8 16.4 19.8 13.5"
            stroke="#1E6FA8"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className={className}
          aria-hidden="true"
        >
          <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
        </svg>
      );
    default:
      return <Cloud className={className} />;
  }
};

/**
 * ============================================================================
 * FLOATING Y2K AQUA & CHROME GLASS NAVIGATION BAR
 * ============================================================================
 */
const Navbar = ({
  skyMode,
  toggleSkyMode,
  activeSection,
  onOpenResume,
  scrollProgress,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "architecture", label: "Pipeline" },
    { id: "certifications", label: "Certifications" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [mobileMenuOpen]);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="sticky top-3 z-50 px-3 sm:px-6 lg:px-8 pt-1">
      <div className="max-w-7xl mx-auto">
        <div className="y2k-nav-bar relative overflow-hidden rounded-2xl lg:rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between transition-all duration-300">
          {/* Personal Glossy Aqua Orb Monogram & Brand */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center gap-3 group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4] rounded-full"
            aria-label="Shaikh Arib Bagwan Home"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-full y2k-aqua-orb text-white font-mono font-bold text-xs tracking-wider group-hover:scale-105 transition-transform">
              <span className="relative z-10 drop-shadow-sm">SAB</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm sm:text-base tracking-tight text-[#10304B]">
                Shaikh Arib Bagwan
              </span>
            </div>
          </button>

          {/* Desktop Navigation Pills */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4] ${
                    isActive
                      ? "y2k-aqua-pill text-[#0D2E49]"
                      : "text-[#2D5270] hover:text-[#0F324F] hover:bg-white/70"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Sky Ambiance Toggle + Glossy Aqua Resume CTA + Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleSkyMode}
              title={
                skyMode === "aqua"
                  ? "Switch to Lavender Frost Ambiance"
                  : "Switch to Sky Aqua Ambiance"
              }
              aria-label="Switch soft sky ambiance"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-full y2k-chrome-btn text-[#1D5E91] hover:text-[#0F3758] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4]"
            >
              {skyMode === "aqua" ? (
                <Sparkles className="w-4 h-4 text-[#2583C7]" />
              ) : (
                <Sun className="w-4 h-4 text-[#5D58B8]" />
              )}
              <span className="hidden xl:inline text-[11px] font-mono font-bold text-[#194C75]">
                {skyMode === "aqua" ? "Aqua" : "Frost"}
              </span>
            </button>

            <button
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-bold text-white y2k-aqua-btn transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Resume</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-full y2k-chrome-btn text-[#143B5B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Subtle Aqua Scroll Progress Hairline */}
          <div
            className="pointer-events-none absolute bottom-0 left-0 h-[2.5px] bg-gradient-to-r from-[#75C9F5] via-[#3A9EE0] to-[#B9B6F5] transition-all duration-150"
            style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
            aria-hidden="true"
          />
        </div>

        {/* Mobile Glass Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 rounded-2xl y2k-glass-card p-4 space-y-1.5 shadow-xl">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  activeSection === item.id
                    ? "y2k-aqua-pill text-[#0D2E49]"
                    : "text-[#244966] hover:bg-white/80"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold text-white y2k-aqua-btn"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

/**
 * ============================================================================
 * FUTURISTIC 3D Y2K AQUA GLOBE, CLOUD & CHROME ORBIT ILLUSTRATION (HERO RIGHT)
 * ============================================================================
 */
const Y2KCloudGlobeShowcase = () => {
  const [selectedNode, setSelectedNode] = useState("aws");

  const nodeDetails = {
    git: {
      badge: "MODULE 01 // SOURCE CONTROL",
      title: "Git & GitHub Repository",
      detail:
        "Declarative HCL templates & application source versioned with automated webhook triggers.",
      tags: ["main branch", "HCL Config", "Webhook"],
    },
    cicd: {
      badge: "MODULE 02 // CI/CD ENGINE",
      title: "Jenkins & Docker Pipeline",
      detail:
        "Automated build validation, container packaging, and Terraform plan execution.",
      tags: ["Jenkinsfile", "Docker Image", "Automated Gate"],
    },
    iac: {
      badge: "MODULE 03 // INFRASTRUCTURE AS CODE",
      title: "Terraform State & Provisioner",
      detail:
        "Idempotent provisioning of isolated AWS networking, security groups, and compute.",
      tags: ["terraform apply", "Zero Drift", "VPC Module"],
    },
    aws: {
      badge: "MODULE 04 // CLOUD CORE",
      title: "AWS Cloud Architecture",
      detail:
        "Production-grade VPC hosting EC2 compute, S3 object storage, RDS, and least-privilege IAM.",
      tags: ["EC2", "S3", "VPC", "IAM", "RDS"],
    },
  };

  const activeInfo = nodeDetails[selectedNode];

  return (
    <div className="y2k-glass-card rounded-3xl overflow-hidden relative">
      {/* Classic Early-2000s Brushed Chrome Window Title Bar */}
      <div className="y2k-window-bar px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Translucent Aqua Window Jewels */}
          <span className="w-3 h-3 rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#75C9F5] border border-[#68B4DF] shadow-inner" />
          <span className="w-3 h-3 rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#A9DFFF] border border-[#8CB9D8] shadow-inner" />
          <span className="w-3 h-3 rounded-full bg-gradient-to-b from-[#FFFFFF] to-[#B9B6F5] border border-[#9E9BE0] shadow-inner" />
          <span className="ml-2 text-xs font-mono font-semibold text-[#1D4B70]">
            AQUA_CLOUD_NET.EXE — 3D TOPOLOGY
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-white/90 text-[#196AA6] border border-[#C5D9E8] shadow-sm">
          <span className="w-2 h-2 rounded-full bg-[#47B5F5] animate-ping" />
          <span>ONLINE</span>
        </span>
      </div>

      {/* Interactive 3D-Style Y2K Globe, Glossy Cloud & Orbiting Nodes SVG */}
      <div className="p-5 sm:p-6">
        <div className="relative rounded-2xl bg-gradient-to-b from-[#EAF8FF] via-[#DDF4FF] to-[#FFFFFF] border border-[#C5D9E8] p-3 shadow-inner overflow-hidden">
          <svg
            viewBox="0 0 460 250"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Futuristic 3D Y2K Cloud and Globe Infrastructure Topology"
          >
            <defs>
              {/* Glossy 3D Aqua Sphere Gradient */}
              <radialGradient id="aquaGlobeGrad" cx="35%" cy="30%" r="68%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="28%" stopColor="#A9DFFF" />
                <stop offset="68%" stopColor="#58B6EC" />
                <stop offset="100%" stopColor="#2679B5" />
              </radialGradient>

              {/* Specular Top Reflection for 3D Globe */}
              <linearGradient
                id="globeSpecular"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
              </linearGradient>

              {/* Chrome Silver Orbit Ring Gradient */}
              <linearGradient
                id="chromeRingGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="40%" stopColor="#8CB9D8" />
                <stop offset="70%" stopColor="#C5D9E8" />
                <stop offset="100%" stopColor="#3B93CF" />
              </linearGradient>

              {/* Glossy 3D Y2K Cloud Gradient */}
              <linearGradient
                id="y2kCloudFill"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="65%" stopColor="#EAF8FF" />
                <stop offset="100%" stopColor="#A9DFFF" />
              </linearGradient>
            </defs>

            {/* Subtle Radial Latitude / Longitude Grid behind Globe */}
            <circle
              cx="230"
              cy="122"
              r="88"
              fill="none"
              stroke="#8CB9D8"
              strokeOpacity="0.28"
              strokeDasharray="3 4"
            />
            <circle
              cx="230"
              cy="122"
              r="112"
              fill="none"
              stroke="#B9B6F5"
              strokeOpacity="0.32"
              strokeDasharray="2 5"
            />

            {/* 3D Aqua Cyber-Globe Core */}
            <circle
              cx="230"
              cy="122"
              r="56"
              fill="url(#aquaGlobeGrad)"
              stroke="#8CB9D8"
              strokeWidth="1.2"
            />
            {/* Globe Meridian & Parallel Wireframes */}
            <ellipse
              cx="230"
              cy="122"
              rx="28"
              ry="56"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.55"
              strokeWidth="1.1"
            />
            <ellipse
              cx="230"
              cy="122"
              rx="46"
              ry="56"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.38"
              strokeWidth="1"
            />
            <ellipse
              cx="230"
              cy="122"
              rx="56"
              ry="20"
              fill="none"
              stroke="#FFFFFF"
              strokeOpacity="0.5"
              strokeWidth="1.1"
            />
            {/* Top Specular Gloss Arc */}
            <ellipse
              cx="230"
              cy="96"
              rx="34"
              ry="18"
              fill="url(#globeSpecular)"
            />

            {/* Tilted Chrome Orbital Rings */}
            <ellipse
              cx="230"
              cy="122"
              rx="132"
              ry="42"
              transform="rotate(-16 230 122)"
              fill="none"
              stroke="url(#chromeRingGrad)"
              strokeWidth="2.2"
            />
            <ellipse
              cx="230"
              cy="122"
              rx="124"
              ry="38"
              transform="rotate(18 230 122)"
              fill="none"
              stroke="#75C9F5"
              strokeWidth="1.5"
              strokeDasharray="6 5"
              className="animate-[dashFlow_2.2s_linear_infinite]"
            />

            {/* Floating Glossy 3D Y2K Cloud Emblem over Lower Globe */}
            <g transform="translate(174, 128)">
              <path
                d="M24 38 H88 C99 38 107 30 107 20 C107 11 100 3 91 2 C87 -8 76 -14 64 -13 C53 -12 44 -5 41 5 C38 3 34 2 30 2 C19 2 11 10 11 20 C11 30 17 38 24 38 Z"
                fill="url(#y2kCloudFill)"
                stroke="#8CB9D8"
                strokeWidth="1.5"
              />
              <text
                x="58"
                y="22"
                textAnchor="middle"
                fill="#14446B"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                CLOUD.IaC
              </text>
            </g>

            {/* Chrome 4-Point Sparkles */}
            <path
              d="M126 42 C127 49 130 52 137 53 C130 54 127 57 126 64 C125 57 122 54 115 53 C122 52 125 49 126 42 Z"
              fill="#FFFFFF"
              stroke="#75C9F5"
              strokeWidth="0.8"
            />
            <path
              d="M342 184 C343 189 345 191 350 192 C345 193 343 195 342 200 C341 195 339 193 334 192 C339 191 341 189 342 184 Z"
              fill="#FFFFFF"
              stroke="#B9B6F5"
              strokeWidth="0.8"
            />

            {/* Subtle Data Telemetry Links from Corner Nodes to Center Globe */}
            <line
              x1="118"
              y1="62"
              x2="176"
              y2="96"
              stroke="#75C9F5"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <line
              x1="342"
              y1="62"
              x2="284"
              y2="96"
              stroke="#75C9F5"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <line
              x1="122"
              y1="186"
              x2="176"
              y2="152"
              stroke="#B9B6F5"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <line
              x1="338"
              y1="186"
              x2="284"
              y2="152"
              stroke="#75C9F5"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />

            {/* INTERACTIVE NODE 1: Git / GitHub (Top Left) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Git and GitHub Repository module"
              onClick={() => setSelectedNode("git")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedNode("git");
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="14"
                y="22"
                width="104"
                height="52"
                rx="14"
                fill="#FFFFFF"
                fillOpacity="0.95"
                stroke={selectedNode === "git" ? "#2A89C8" : "#C5D9E8"}
                strokeWidth={selectedNode === "git" ? "2.2" : "1.4"}
              />
              <text
                x="66"
                y="44"
                textAnchor="middle"
                fill="#10324E"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                Git / GitHub
              </text>
              <text
                x="66"
                y="60"
                textAnchor="middle"
                fill="#2A89C8"
                fontSize="9"
                fontFamily="monospace"
              >
                git push main
              </text>
            </g>

            {/* INTERACTIVE NODE 2: Jenkins CI (Top Right) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Jenkins CI and Docker Pipeline module"
              onClick={() => setSelectedNode("cicd")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedNode("cicd");
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="342"
                y="22"
                width="104"
                height="52"
                rx="14"
                fill="#FFFFFF"
                fillOpacity="0.95"
                stroke={selectedNode === "cicd" ? "#2A89C8" : "#C5D9E8"}
                strokeWidth={selectedNode === "cicd" ? "2.2" : "1.4"}
              />
              <text
                x="394"
                y="44"
                textAnchor="middle"
                fill="#10324E"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                Jenkins CI
              </text>
              <text
                x="394"
                y="60"
                textAnchor="middle"
                fill="#2A89C8"
                fontSize="9"
                fontFamily="monospace"
              >
                Build &amp; Docker
              </text>
            </g>

            {/* INTERACTIVE NODE 3: Terraform IaC (Bottom Left) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect Terraform Infrastructure as Code module"
              onClick={() => setSelectedNode("iac")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedNode("iac");
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="14"
                y="174"
                width="108"
                height="54"
                rx="14"
                fill="#FFFFFF"
                fillOpacity="0.95"
                stroke={selectedNode === "iac" ? "#7E79D9" : "#C5D9E8"}
                strokeWidth={selectedNode === "iac" ? "2.2" : "1.4"}
              />
              <text
                x="68"
                y="197"
                textAnchor="middle"
                fill="#10324E"
                fontSize="10.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                Terraform IaC
              </text>
              <text
                x="68"
                y="213"
                textAnchor="middle"
                fill="#5D58B8"
                fontSize="9"
                fontFamily="monospace"
              >
                plan &amp; apply
              </text>
            </g>

            {/* INTERACTIVE NODE 4: AWS VPC (Bottom Right) */}
            <g
              role="button"
              tabIndex={0}
              aria-label="Inspect AWS Cloud Architecture module"
              onClick={() => setSelectedNode("aws")}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedNode("aws");
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x="338"
                y="172"
                width="108"
                height="58"
                rx="14"
                fill="#EAF8FF"
                stroke={selectedNode === "aws" ? "#2A89C8" : "#8CB9D8"}
                strokeWidth={selectedNode === "aws" ? "2.4" : "1.5"}
              />
              <text
                x="392"
                y="195"
                textAnchor="middle"
                fill="#0E304C"
                fontSize="11"
                fontWeight="700"
                fontFamily="monospace"
              >
                AWS VPC
              </text>
              <text
                x="392"
                y="211"
                textAnchor="middle"
                fill="#1F75B2"
                fontSize="9"
                fontFamily="monospace"
              >
                EC2 • S3 • IAM
              </text>
            </g>
          </svg>
        </div>

        {/* Interactive Node Inspector Drawer */}
        <div className="mt-4 p-4 rounded-2xl bg-white/85 border border-[#C5D9E8] shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] font-mono tracking-wider uppercase text-[#1B75B5] font-bold">
              {activeInfo.badge}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {activeInfo.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#EAF8FF] text-[#1D527A] border border-[#C5D9E8]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <h3 className="text-sm font-bold text-[#0F2F4A] mb-1">
            {activeInfo.title}
          </h3>
          <p className="text-xs leading-relaxed text-[#355A78]">
            {activeInfo.detail}
          </p>
        </div>
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * HERO SECTION
 * ============================================================================
 */
const HeroSection = ({ onOpenResume, onNotify }) => {
  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSocialClick = (e, label) => {
    if (PORTFOLIO_CONFIG.personal.isPlaceholderLinks) {
      e.preventDefault();
      onNotify(
        `${label} placeholder link clicked — update PORTFOLIO_CONFIG.personal.${label.toLowerCase()}Url with your live profile.`,
      );
    }
  };

  return (
    <section
      id="home"
      className="relative pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Column: Chrome & Aqua Metallic Name, Headline & Glossy Buttons */}
          <div className="lg:col-span-7 space-y-6">
            {/* Soft Aqua Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-[#C5D9E8] shadow-sm text-xs sm:text-sm font-semibold text-[#14476E]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#75C9F5] opacity-85" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2B93D6]" />
              </span>
              <span>{PORTFOLIO_CONFIG.personal.availability}</span>
            </div>

            {/* Name & Futuristic Y2K Display Typography */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#3577A8]">
                <Y2KChromeStar className="w-4 h-4" color="#4AA8E4" />
                <span>WELCOME TO MY CLOUD ARCHITECTURE PORTFOLIO</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#0E2E49]">
                Hi, I&apos;m{" "}
                <span className="block sm:inline y2k-chrome-headline italic pr-1">
                  {PORTFOLIO_CONFIG.personal.name}.
                </span>
              </h1>

              <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#1E5885]">
                {PORTFOLIO_CONFIG.personal.headline}
              </h2>
            </div>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg leading-relaxed max-w-2xl text-[#2D5270]">
              First-year Master of Computer Applications (MCA) student in{" "}
              <span className="text-[#0F3554] font-semibold">
                {PORTFOLIO_CONFIG.personal.location}
              </span>
              . Focused on designing cloud-native architectures on AWS &amp;
              Azure, automating infrastructure with Terraform, and building
              reliable CI/CD delivery pipelines.
            </p>

            {/* Classic Y2K Glossy Aqua & Brushed Silver CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-white y2k-aqua-btn transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4]"
              >
                <span>Explore My Work</span>
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold text-[#133B5C] y2k-chrome-btn transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4]"
              >
                <Download className="w-4 h-4 text-[#2381C4]" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Social Links & Core Cloud Stack Strip */}
            <div className="pt-4 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2.5">
                <a
                  href={ensureExternalProtocol(
                    PORTFOLIO_CONFIG.personal.githubUrl,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleSocialClick(e, "GitHub")}
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-full y2k-chrome-btn text-[#163F61] hover:text-[#2381C4] transition-all"
                >
                  <BrandLogo name="github" className="w-5 h-5" />
                </a>
                <a
                  href={ensureExternalProtocol(
                    PORTFOLIO_CONFIG.personal.linkedinUrl,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handleSocialClick(e, "LinkedIn")}
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-full y2k-chrome-btn text-[#163F61] hover:text-[#2381C4] transition-all"
                >
                  <BrandLogo name="linkedin" className="w-5 h-5" />
                </a>
                <a
                  href="#contact"
                  aria-label="Contact Section"
                  className="p-2.5 rounded-full y2k-chrome-btn text-[#163F61] hover:text-[#2381C4] transition-all"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>

              <div className="h-6 w-px bg-[#C5D9E8] hidden sm:block" />

              {/* Core Stack Strip */}
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/80 border border-[#C5D9E8] text-xs font-mono text-[#2C5575]">
                <span className="font-semibold text-[#17486E]">
                  Core Stack:
                </span>
                <div className="flex items-center gap-2.5">
                  <span title="Amazon Web Services">
                    <BrandLogo name="aws" className="w-5 h-5" />
                  </span>
                  <span title="Microsoft Azure">
                    <BrandLogo name="azure" className="w-5 h-5" />
                  </span>
                  <span title="Terraform IaC">
                    <BrandLogo name="terraform" className="w-5 h-5" />
                  </span>
                  <span title="Jenkins CI/CD">
                    <BrandLogo name="jenkins" className="w-5 h-5" />
                  </span>
                  <span title="Docker">
                    <BrandLogo name="docker" className="w-5 h-5" />
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Futuristic 3D Cloud & Globe Showcase */}
          <div className="lg:col-span-5">
            <Y2KCloudGlobeShowcase />
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * ABOUT ME SECTION
 * ============================================================================
 */
const AboutSection = () => {
  const pillars = [
    {
      icon: Cloud,
      title: "Cloud Architecture",
      desc: "Designing secure, well-structured AWS and Azure environments leveraging VPC networking, IAM least privilege, EC2 compute, and S3 storage.",
    },
    {
      icon: Layers,
      title: "Infrastructure as Code",
      desc: "Replacing manual console clicks with reproducible, version-controlled Terraform configurations for consistent environment provisioning.",
    },
    {
      icon: Workflow,
      title: "CI/CD & Automation",
      desc: "Streamlining build, test, and deployment lifecycles with Jenkins pipelines, Docker containers, Git workflows, and Linux scripting.",
    },
    {
      icon: Code2,
      title: "Software Engineering Roots",
      desc: "Strong programming foundation in Java, C++, PHP, SQL, and web technologies—enabling full-stack understanding from code to cloud.",
    },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-[#C5D9E8] text-xs font-mono uppercase tracking-wider text-[#1C74B4] font-semibold mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>01 // About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E2E49]">
            Bridging Software Development with{" "}
            <span className="italic text-[#2279B8]">
              Cloud &amp; DevOps Automation
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Bio Glass Window */}
          <div className="lg:col-span-6 y2k-glass-card rounded-3xl overflow-hidden flex flex-col justify-between">
            <div>
              <div className="y2k-window-bar px-6 py-3 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#17486E]">
                  PROFILE_OVERVIEW.DOC
                </span>
                <Y2KChromeStar className="w-4 h-4" color="#4AA8E4" />
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-3 py-1 rounded-full bg-[#EAF8FF] text-[#154B75] border border-[#C5D9E8]">
                    <GraduationCap className="w-3.5 h-3.5 text-[#2785C7]" />
                    {PORTFOLIO_CONFIG.personal.education}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-3 py-1 rounded-full bg-white text-[#1E5078] border border-[#C5D9E8]">
                    <MapPin className="w-3.5 h-3.5 text-[#2785C7]" />
                    {PORTFOLIO_CONFIG.personal.location}
                  </span>
                </div>

                <p className="text-base leading-relaxed text-[#1A3F5E]">
                  I am{" "}
                  <strong className="text-[#0B2942]">Shaikh Arib Bagwan</strong>
                  , a first-year Master of Computer Applications (MCA) student
                  driven by a deep interest in cloud architecture, automated
                  infrastructure, and modern DevOps engineering.
                </p>

                <p className="text-sm sm:text-base leading-relaxed text-[#335877]">
                  Rather than treating infrastructure as an afterthought, I
                  focus on how applications are provisioned, secured, and
                  delivered at scale. Through hands-on projects like{" "}
                  <span className="text-[#1873B5] font-semibold">
                    FluxDrive
                  </span>{" "}
                  and{" "}
                  <span className="text-[#1873B5] font-semibold">
                    Terraform IaC UI
                  </span>
                  , I have worked directly with AWS services (EC2, S3, VPC, IAM,
                  RDS), Terraform automation, Linux environments, and CI/CD
                  pipelines.
                </p>
              </div>
            </div>

            <div className="mx-6 sm:mx-8 mb-6 sm:mb-8 pt-5 border-t border-[#C5D9E8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#2785C7] font-bold block">
                  Current Career Goal
                </span>
                <span className="text-sm font-bold text-[#0F314E]">
                  Cloud Engineer / DevOps Internships &amp; Entry-Level Roles
                </span>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1B75B5] hover:text-[#104E7D] transition-colors"
              >
                <span>Connect with me</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right 2x2 Glossy Engineering Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="y2k-glass-card rounded-2xl p-5 sm:p-6 transition-all duration-200 hover:-translate-y-1"
                >
                  <div className="w-11 h-11 rounded-2xl y2k-aqua-orb text-white flex items-center justify-center mb-4 shadow-md">
                    <Icon className="w-5 h-5 relative z-10" />
                  </div>
                  <h3 className="text-base font-bold text-[#0E2E49] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#345978]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * TECHNICAL SKILLS SECTION (Glossy Y2K Chrome & Ice-Blue Cards)
 * ============================================================================
 */
const SkillsSection = () => {
  const getCategoryIcon = (type) => {
    switch (type) {
      case "cloud":
        return Cloud;
      case "workflow":
        return Workflow;
      case "layers":
        return Layers;
      case "code":
        return Code2;
      default:
        return Database;
    }
  };

  return (
    <section id="skills" className="py-20 sm:py-24 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-[#C5D9E8] text-xs font-mono uppercase tracking-wider text-[#1C74B4] font-semibold mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>02 // Technical Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E2E49] mb-3">
            Cloud, DevOps &amp;{" "}
            <span className="italic text-[#2279B8]">Engineering Matrix</span>
          </h2>
          <p className="text-sm sm:text-base text-[#345978]">
            Structured across cloud platforms, infrastructure automation, CI/CD
            tooling, and core programming languages used in my academic and
            hands-on engineering builds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PORTFOLIO_CONFIG.skillCategories.map((category) => {
            const Icon = getCategoryIcon(category.icon);
            return (
              <div
                key={category.id}
                className="y2k-glass-card rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Brushed Chrome Header */}
                  <div className="y2k-window-bar px-5 py-2.5 flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-[#256394]">
                      {category.badgeCode}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#75C9F5]" />
                  </div>

                  <div className="p-6">
                    <div className="flex items-start gap-3.5 mb-5">
                      <div className="p-2.5 rounded-2xl y2k-aqua-orb text-white shrink-0">
                        <Icon className="w-5 h-5 relative z-10" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-[#0E2E49]">
                          {category.title}
                        </h3>
                        <p className="text-xs mt-0.5 leading-relaxed text-[#3A5F7D]">
                          {category.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Glossy Ice-Blue Skill Pills */}
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 border border-[#C5D9E8] text-xs font-semibold text-[#123654] shadow-sm"
                        >
                          <span>{skill.name}</span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#EAF8FF] text-[#1D6BA6] border border-[#DDF4FF]">
                            {skill.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * PROJECT ARCHITECTURE SCHEMATIC ILLUSTRATION (Light Blue & Chrome Y2K Style)
 * ============================================================================
 */
const ProjectSchematicPreview = ({ type }) => {
  if (type === "fluxdrive") {
    return (
      <div className="rounded-2xl bg-gradient-to-b from-[#EAF8FF] to-[#FFFFFF] border border-[#C5D9E8] p-4 mb-5 shadow-inner">
        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#1C74B4] mb-2">
          <span>BLUEPRINT // S3 OBJECT STORAGE FLOW</span>
          <span>AWS IAM + S3 + MYSQL</span>
        </div>
        <svg viewBox="0 0 420 96" className="w-full h-auto" aria-hidden="true">
          <rect
            x="6"
            y="18"
            width="92"
            height="58"
            rx="12"
            fill="#FFFFFF"
            stroke="#59B4EB"
            strokeWidth="1.5"
          />
          <text
            x="52"
            y="43"
            textAnchor="middle"
            fill="#0F304C"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
          >
            Web Client
          </text>
          <text
            x="52"
            y="59"
            textAnchor="middle"
            fill="#2381C4"
            fontSize="8.5"
            fontFamily="monospace"
          >
            Auth &amp; UI
          </text>

          <line
            x1="98"
            y1="47"
            x2="146"
            y2="47"
            stroke="#59B4EB"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />

          <rect
            x="146"
            y="18"
            width="104"
            height="58"
            rx="12"
            fill="#FFFFFF"
            stroke="#8CB9D8"
            strokeWidth="1.5"
          />
          <text
            x="198"
            y="43"
            textAnchor="middle"
            fill="#0F304C"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
          >
            PHP Backend
          </text>
          <text
            x="198"
            y="59"
            textAnchor="middle"
            fill="#4A55A2"
            fontSize="8.5"
            fontFamily="monospace"
          >
            AWS SDK + IAM
          </text>

          <line
            x1="250"
            y1="34"
            x2="300"
            y2="24"
            stroke="#4AA8E4"
            strokeWidth="1.6"
          />
          <line
            x1="250"
            y1="60"
            x2="300"
            y2="70"
            stroke="#7E79D9"
            strokeWidth="1.6"
          />

          <rect
            x="300"
            y="6"
            width="112"
            height="36"
            rx="10"
            fill="#DDF4FF"
            stroke="#59B4EB"
            strokeWidth="1.5"
          />
          <text
            x="356"
            y="28"
            textAnchor="middle"
            fill="#103A5C"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            Amazon S3 Bucket
          </text>

          <rect
            x="300"
            y="52"
            width="112"
            height="36"
            rx="10"
            fill="#F4F8FC"
            stroke="#B9B6F5"
            strokeWidth="1.5"
          />
          <text
            x="356"
            y="74"
            textAnchor="middle"
            fill="#2E3675"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            MySQL Metadata
          </text>
        </svg>
      </div>
    );
  }

  if (type === "terraform") {
    return (
      <div className="rounded-2xl bg-gradient-to-b from-[#EAF8FF] to-[#FFFFFF] border border-[#C5D9E8] p-4 mb-5 shadow-inner">
        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#4C51A8] mb-2">
          <span>BLUEPRINT // TERRAFORM AWS VPC PROVISIONING</span>
          <span>HCL -&gt; AWS API</span>
        </div>
        <svg viewBox="0 0 420 96" className="w-full h-auto" aria-hidden="true">
          <rect
            x="6"
            y="18"
            width="98"
            height="58"
            rx="12"
            fill="#FFFFFF"
            stroke="#B9B6F5"
            strokeWidth="1.5"
          />
          <text
            x="55"
            y="43"
            textAnchor="middle"
            fill="#0F304C"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
          >
            IaC Web UI
          </text>
          <text
            x="55"
            y="59"
            textAnchor="middle"
            fill="#5D58B8"
            fontSize="8.5"
            fontFamily="monospace"
          >
            Config Params
          </text>

          <line
            x1="104"
            y1="47"
            x2="144"
            y2="47"
            stroke="#8CB9D8"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />

          <rect
            x="144"
            y="18"
            width="102"
            height="58"
            rx="12"
            fill="#FFFFFF"
            stroke="#59B4EB"
            strokeWidth="1.5"
          />
          <text
            x="195"
            y="43"
            textAnchor="middle"
            fill="#0F304C"
            fontSize="10"
            fontWeight="700"
            fontFamily="monospace"
          >
            Terraform CLI
          </text>
          <text
            x="195"
            y="59"
            textAnchor="middle"
            fill="#2381C4"
            fontSize="8.5"
            fontFamily="monospace"
          >
            plan &amp; apply
          </text>

          <line
            x1="246"
            y1="47"
            x2="282"
            y2="47"
            stroke="#4AA8E4"
            strokeWidth="1.6"
          />

          <rect
            x="282"
            y="8"
            width="132"
            height="80"
            rx="12"
            fill="#DDF4FF"
            stroke="#59B4EB"
            strokeWidth="1.5"
          />
          <text
            x="348"
            y="28"
            textAnchor="middle"
            fill="#103A5C"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            AWS Custom VPC
          </text>
          <text
            x="348"
            y="46"
            textAnchor="middle"
            fill="#26547A"
            fontSize="8.5"
            fontFamily="monospace"
          >
            Public Subnet + IGW
          </text>
          <text
            x="348"
            y="62"
            textAnchor="middle"
            fill="#1C74B4"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            EC2 + Security Group
          </text>
        </svg>
      </div>
    );
  }

  if (type === "trustguard") {
    return (
      <div className="rounded-2xl bg-gradient-to-b from-[#EAF8FF] to-[#FFFFFF] border border-[#C5D9E8] p-3.5 mb-4 shadow-inner">
        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#1C74B4] mb-1.5">
          <span>BLUEPRINT // CI/CD RELEASE PIPELINE</span>
          <span>GIT -&gt; TF -&gt; AWS</span>
        </div>
        <svg viewBox="0 0 420 68" className="w-full h-auto" aria-hidden="true">
          <rect
            x="6"
            y="10"
            width="112"
            height="48"
            rx="10"
            fill="#FFFFFF"
            stroke="#8CB9D8"
            strokeWidth="1.4"
          />
          <text
            x="62"
            y="31"
            textAnchor="middle"
            fill="#0F304C"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            Jenkins CI
          </text>
          <text
            x="62"
            y="46"
            textAnchor="middle"
            fill="#2381C4"
            fontSize="8"
            fontFamily="monospace"
          >
            Build &amp; Verify
          </text>

          <line
            x1="118"
            y1="34"
            x2="154"
            y2="34"
            stroke="#59B4EB"
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />

          <rect
            x="154"
            y="10"
            width="112"
            height="48"
            rx="10"
            fill="#FFFFFF"
            stroke="#B9B6F5"
            strokeWidth="1.4"
          />
          <text
            x="210"
            y="31"
            textAnchor="middle"
            fill="#0F304C"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            Terraform IaC
          </text>
          <text
            x="210"
            y="46"
            textAnchor="middle"
            fill="#5D58B8"
            fontSize="8"
            fontFamily="monospace"
          >
            Env Provision
          </text>

          <line
            x1="266"
            y1="34"
            x2="302"
            y2="34"
            stroke="#59B4EB"
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />

          <rect
            x="302"
            y="10"
            width="112"
            height="48"
            rx="10"
            fill="#DDF4FF"
            stroke="#59B4EB"
            strokeWidth="1.4"
          />
          <text
            x="358"
            y="31"
            textAnchor="middle"
            fill="#103A5C"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            AWS Target
          </text>
          <text
            x="358"
            y="46"
            textAnchor="middle"
            fill="#1C74B4"
            fontSize="8"
            fontFamily="monospace"
          >
            Managed Deploy
          </text>
        </svg>
      </div>
    );
  }

  if (type === "attendwise") {
    return (
      <div className="rounded-2xl bg-gradient-to-b from-[#EAF8FF] to-[#FFFFFF] border border-[#C5D9E8] p-3.5 mb-4 shadow-inner">
        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#1C74B4] mb-1.5">
          <span>BLUEPRINT // ANDROID OFFLINE-FIRST DATA</span>
          <span>JAVA + SQLITE</span>
        </div>
        <svg viewBox="0 0 420 68" className="w-full h-auto" aria-hidden="true">
          <rect
            x="6"
            y="10"
            width="118"
            height="48"
            rx="10"
            fill="#FFFFFF"
            stroke="#59B4EB"
            strokeWidth="1.4"
          />
          <text
            x="65"
            y="31"
            textAnchor="middle"
            fill="#0F304C"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            Android XML UI
          </text>
          <text
            x="65"
            y="46"
            textAnchor="middle"
            fill="#2381C4"
            fontSize="8"
            fontFamily="monospace"
          >
            Timetable &amp; Logs
          </text>

          <line
            x1="124"
            y1="34"
            x2="158"
            y2="34"
            stroke="#59B4EB"
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />

          <rect
            x="158"
            y="10"
            width="112"
            height="48"
            rx="10"
            fill="#FFFFFF"
            stroke="#8CB9D8"
            strokeWidth="1.4"
          />
          <text
            x="214"
            y="31"
            textAnchor="middle"
            fill="#0F304C"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            Java Logic
          </text>
          <text
            x="214"
            y="46"
            textAnchor="middle"
            fill="#1D5E91"
            fontSize="8"
            fontFamily="monospace"
          >
            Attendance % Calc
          </text>

          <line
            x1="270"
            y1="34"
            x2="304"
            y2="34"
            stroke="#59B4EB"
            strokeWidth="1.6"
            strokeDasharray="4 3"
          />

          <rect
            x="304"
            y="10"
            width="110"
            height="48"
            rx="10"
            fill="#DDF4FF"
            stroke="#59B4EB"
            strokeWidth="1.4"
          />
          <text
            x="359"
            y="31"
            textAnchor="middle"
            fill="#103A5C"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            SQLite Store
          </text>
          <text
            x="359"
            y="46"
            textAnchor="middle"
            fill="#1C74B4"
            fontSize="8"
            fontFamily="monospace"
          >
            Relational Tables
          </text>
        </svg>
      </div>
    );
  }

  return null;
};

/**
 * ============================================================================
 * FEATURED PROJECTS SECTION (Y2K Software Showcase Windows + Filters)
 * ============================================================================
 */
const ProjectsSection = ({ onNotify }) => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [activeProjectModal, setActiveProjectModal] = useState(null);

  useEffect(() => {
    if (!activeProjectModal) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") setActiveProjectModal(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [activeProjectModal]);

  const filters = ["All", "Cloud", "DevOps", "Web", "Android"];

  const filteredProjects =
    selectedFilter === "All"
      ? PORTFOLIO_CONFIG.projects
      : PORTFOLIO_CONFIG.projects.filter((p) =>
          p.categories.includes(selectedFilter),
        );

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const standardProjects = filteredProjects.filter((p) => !p.featured);

  const handleRepoClick = (e, project) => {
    if (
      PORTFOLIO_CONFIG.personal.isPlaceholderLinks ||
      !project.githubUrl ||
      project.githubUrl === "#"
    ) {
      e.preventDefault();
      onNotify(
        `Placeholder GitHub link for "${project.title}" — replace githubUrl in PORTFOLIO_CONFIG with your repository URL.`,
      );
    }
  };

  return (
    <section id="projects" className="py-20 sm:py-24 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-[#C5D9E8] text-xs font-mono uppercase tracking-wider text-[#1C74B4] font-semibold mb-3">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>03 // Featured Software &amp; Cloud Builds</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E2E49] mb-3">
              Cloud Infrastructure &amp;{" "}
              <span className="italic text-[#2279B8]">
                Application Showcases
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#345978]">
              Hands-on systems demonstrating AWS cloud architecture, Terraform
              Infrastructure as Code, deployment automation, and software
              development.
            </p>
          </div>

          {/* Glossy Y2K Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-full bg-white/85 border border-[#C5D9E8] shadow-sm self-start md:self-auto"
          >
            {filters.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4] ${
                    active
                      ? "y2k-aqua-btn text-white"
                      : "text-[#2C5372] hover:text-[#0E2E49] hover:bg-[#EAF8FF]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Spotlight Software Windows (FluxDrive & Terraform IaC UI) */}
        {featuredProjects.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="y2k-glass-card rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Classic Early-2000s Software Product Window Bar */}
                  <div className="y2k-window-bar px-6 py-3 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#75C9F5] border border-[#5AA8D6]" />
                      <span className="text-[11px] font-mono font-bold text-[#1A5888]">
                        {project.versionBadge}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {project.categories.map((cat) => (
                        <span
                          key={cat}
                          className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-white/90 text-[#154A73] border border-[#C5D9E8]"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#0E2E49] mb-1.5">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-mono font-semibold text-[#1E76B6] mb-4">
                      {project.tagline}
                    </p>

                    {/* Light-Blue Architectural Schematic */}
                    <ProjectSchematicPreview type={project.schematicType} />

                    <p className="text-sm leading-relaxed text-[#2D5270] mb-5">
                      {project.description}
                    </p>

                    {/* Key Technical Highlights */}
                    <div className="mb-4">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#266796] mb-2.5">
                        Key System Capabilities
                      </h4>
                      <ul className="space-y-2">
                        {project.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1E4463]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#2B93D6] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Footer: Tech Pills + Glossy Action Buttons */}
                <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-white/95 border border-[#C5D9E8] text-[#17466B]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#C5D9E8] flex flex-wrap items-center gap-3">
                    <a
                      href={ensureExternalProtocol(project.githubUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleRepoClick(e, project)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white y2k-aqua-btn transition-all"
                    >
                      <BrandLogo name="github" className="w-4 h-4" />
                      <span>GitHub Repository</span>
                    </a>

                    <button
                      onClick={() => setActiveProjectModal(project)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#143D5E] y2k-chrome-btn transition-all"
                    >
                      <Eye className="w-4 h-4 text-[#2381C4]" />
                      <span>Architecture Notes</span>
                    </button>

                    {project.liveDemoUrl && (
                      <a
                        href={ensureExternalProtocol(project.liveDemoUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#143D5E] y2k-chrome-btn"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Secondary Projects Grid (TrustGuard & AttendWise) */}
        {standardProjects.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {standardProjects.map((project) => (
              <article
                key={project.id}
                className="y2k-glass-card rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="y2k-window-bar px-5 py-2.5 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold text-[#1D5B8A]">
                      {project.versionBadge}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {project.categories.map((cat) => (
                        <span
                          key={cat}
                          className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-white text-[#174A73] border border-[#C5D9E8]"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0E2E49] mb-1">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono font-semibold text-[#1E76B6] mb-3">
                      {project.tagline}
                    </p>

                    <ProjectSchematicPreview type={project.schematicType} />

                    <p className="text-sm leading-relaxed text-[#2F5472] mb-4">
                      {project.description}
                    </p>

                    <ul className="space-y-1.5 mb-2">
                      {project.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#1E4463]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2B93D6] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-white/95 border border-[#C5D9E8] text-[#17466B]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-[#C5D9E8] flex flex-wrap items-center gap-3">
                    <a
                      href={ensureExternalProtocol(project.githubUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleRepoClick(e, project)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold text-white y2k-aqua-btn transition-all"
                    >
                      <BrandLogo name="github" className="w-3.5 h-3.5" />
                      <span>GitHub Repository</span>
                    </a>

                    <button
                      onClick={() => setActiveProjectModal(project)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#143D5E] y2k-chrome-btn transition-all"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#2381C4]" />
                      <span>Details</span>
                    </button>

                    {project.liveDemoUrl && (
                      <a
                        href={ensureExternalProtocol(project.liveDemoUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#143D5E] y2k-chrome-btn"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Project Architecture Modal (Bright Y2K Glass Window) */}
      {activeProjectModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#8CB9D8]/45 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setActiveProjectModal(null)}
        >
          <div
            className="w-full max-w-2xl y2k-glass-card rounded-3xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="y2k-window-bar px-6 py-3.5 flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#17486E]">
                SYSTEM_ARCHITECTURE_SPEC.DOC
              </span>
              <button
                onClick={() => setActiveProjectModal(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-full y2k-chrome-btn text-[#143D5E]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="modal-project-title"
                className="text-xl sm:text-2xl font-extrabold text-[#0E2E49] mb-4"
              >
                {activeProjectModal.title}
              </h3>

              <div className="p-4 rounded-2xl bg-[#EAF8FF] border border-[#A9DFFF] text-[#113959] mb-5">
                <div className="text-xs font-mono font-bold uppercase text-[#1C74B4] mb-1">
                  Architectural Focus
                </div>
                <p className="text-sm leading-relaxed">
                  {activeProjectModal.architectureHighlight}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#2D5270] mb-5">
                {activeProjectModal.description}
              </p>

              <div className="mb-6">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#1C74B4] mb-2">
                  Implemented Capabilities
                </div>
                <ul className="space-y-2">
                  {activeProjectModal.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-[#163C5B]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2B93D6] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#C5D9E8]">
                <div className="flex flex-wrap gap-1.5">
                  {activeProjectModal.technologies.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-white border border-[#C5D9E8] text-[#164469]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="px-5 py-2 rounded-full text-sm font-bold y2k-aqua-btn text-white"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/**
 * ============================================================================
 * CERTIFICATE PREVIEW THUMBNAIL (Renders actual uploaded Image or PDF)
 * ============================================================================
 */
const CertificatePreviewThumbnail = ({ cert, onOpen }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpen(cert)}
      aria-label={`Open full preview of ${cert.title}`}
      className="group/thumb relative w-full h-44 rounded-2xl bg-gradient-to-b from-[#EAF8FF] via-[#F4F8FC] to-[#FFFFFF] border border-[#C5D9E8] overflow-hidden shadow-inner block text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4]"
    >
      {cert.previewType === "image" && !imgFailed ? (
        <div className="w-full h-full flex items-center justify-center p-3 bg-white/85">
          <img
            src={safeEncodeUrl(cert.previewSrc)}
            alt={`${cert.title} certificate preview`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="max-h-full max-w-full object-contain rounded-lg shadow-sm transition-transform duration-300 group-hover/thumb:scale-105"
          />
        </div>
      ) : cert.previewType === "pdf" ? (
        <div className="relative w-full h-full bg-white overflow-hidden">
          {/* Structured Certificate Summary Layer behind PDF Embed for Instant Legibility */}
          <div className="absolute inset-0 p-4 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#FFFFFF] via-[#F4F8FC] to-[#EAF8FF]">
            <div className="w-9 h-9 rounded-xl y2k-aqua-orb text-white flex items-center justify-center mb-1.5 shadow-sm">
              <Award className="w-4 h-4 relative z-10" />
            </div>
            <span className="text-[11px] font-mono font-bold text-[#14476E] line-clamp-1 px-2">
              {cert.issuer}
            </span>
            <span className="text-xs font-extrabold text-[#0E2E49] line-clamp-1 px-3 mt-0.5">
              {cert.title}
            </span>
            <span className="text-[10px] font-mono text-[#2A79B5] mt-1">
              {cert.fileLabel}
            </span>
          </div>

          <iframe
            src={`${safeEncodeUrl(cert.previewSrc)}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            title={`${cert.title} PDF preview`}
            tabIndex={-1}
            className="relative z-10 w-full h-full pointer-events-none border-0"
          />
          {/* Subtle Top Paper Shine & Click Guard */}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#EAF8FF]/45 via-transparent to-white/15" />
        </div>
      ) : (
        /* Graceful fallback document card if image asset is unavailable */
        <div className="w-full h-full p-4 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#FFFFFF] to-[#EAF8FF]">
          <div className="w-11 h-11 rounded-2xl y2k-aqua-orb text-white flex items-center justify-center mb-2 shadow-sm">
            <Award className="w-5 h-5 relative z-10" />
          </div>
          <span className="text-[11px] font-mono font-bold text-[#14476E] line-clamp-1 px-2">
            {cert.issuer}
          </span>
          <span className="text-[10px] font-mono text-[#2A79B5] mt-0.5">
            {cert.fileLabel}
          </span>
        </div>
      )}

      {/* Glossy Hover Inspection Pill */}
      <div className="absolute inset-0 z-30 bg-[#0E2E49]/0 group-hover/thumb:bg-[#0E2E49]/15 transition-colors flex items-end justify-end p-2.5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-[#8CB9D8] text-[11px] font-mono font-bold text-[#113C60] shadow-md opacity-95 group-hover/thumb:opacity-100 group-hover/thumb:scale-105 transition-all">
          <Eye className="w-3.5 h-3.5 text-[#2381C4]" />
          <span>Full View</span>
        </span>
      </div>
    </button>
  );
};

/**
 * ============================================================================
 * EDUCATION & CERTIFICATIONS SECTION (MCA + Verified Certificate Showcase)
 * ============================================================================
 */
const EducationCertsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeCertificate, setActiveCertificate] = useState(null);
  const [viewerMode, setViewerMode] = useState("pdf"); // 'pdf' | 'image'

  const categories = [
    "All",
    "Cloud",
    "DevOps & Tools",
    "Programming",
    "AI & Machine Learning",
  ];

  const filteredCertificates =
    selectedCategory === "All"
      ? PORTFOLIO_CONFIG.certificates
      : PORTFOLIO_CONFIG.certificates.filter(
          (cert) => cert.category === selectedCategory,
        );

  const openCertificateViewer = (cert) => {
    setActiveCertificate(cert);
    if (cert.fullPdfUrl) {
      setViewerMode("pdf");
    } else {
      setViewerMode("image");
    }
  };

  const navigateCertificate = (direction) => {
    if (!activeCertificate || filteredCertificates.length <= 1) return;
    const currentIdx = filteredCertificates.findIndex(
      (c) => c.id === activeCertificate.id,
    );
    if (currentIdx === -1) return;
    const nextIdx =
      (currentIdx + direction + filteredCertificates.length) %
      filteredCertificates.length;
    openCertificateViewer(filteredCertificates[nextIdx]);
  };

  useEffect(() => {
    if (!activeCertificate) return;

    const handleKeyNav = (e) => {
      if (e.key === "Escape") {
        setActiveCertificate(null);
      } else if (
        (e.key === "ArrowRight" || e.key === "ArrowLeft") &&
        filteredCertificates.length > 1
      ) {
        const currentIdx = filteredCertificates.findIndex(
          (c) => c.id === activeCertificate.id,
        );
        if (currentIdx === -1) return;
        const direction = e.key === "ArrowRight" ? 1 : -1;
        const nextIdx =
          (currentIdx + direction + filteredCertificates.length) %
          filteredCertificates.length;
        const nextCert = filteredCertificates[nextIdx];
        setActiveCertificate(nextCert);
        setViewerMode(nextCert.fullPdfUrl ? "pdf" : "image");
      }
    };

    window.addEventListener("keydown", handleKeyNav);
    return () => window.removeEventListener("keydown", handleKeyNav);
  }, [activeCertificate, filteredCertificates]);

  return (
    <section
      id="certifications"
      className="py-20 sm:py-24 relative scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Academic Education Window (MCA – First Year) */}
        <div className="y2k-glass-card rounded-3xl overflow-hidden mb-14">
          <div className="y2k-window-bar px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-[#1C74B4]" />
              <span className="text-xs font-mono font-bold text-[#17486E]">
                ACADEMIC_RECORD // POSTGRADUATE EDUCATION
              </span>
            </div>
            <span className="text-[11px] font-mono font-semibold text-[#1D73B2]">
              CURRENTLY ENROLLED
            </span>
          </div>

          <div className="p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl y2k-aqua-orb text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6 relative z-10" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1C74B4]">
                  {PORTFOLIO_CONFIG.personal.education}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0E2E49] mt-0.5">
                  Master of Computer Applications (MCA) – First Year
                </h3>
                <p className="text-sm text-[#345978] mt-1">
                  Maharashtra, India • Focusing on Cloud Computing, Distributed
                  Systems, Linux Administration, Networking &amp; Software
                  Engineering.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">
              {[
                "Cloud Computing",
                "Linux & OS",
                "Computer Networks",
                "SQL & DBMS",
                "OOP & Algorithms",
              ].map((subject) => (
                <span
                  key={subject}
                  className="text-xs font-semibold px-3 py-1 rounded-full bg-white/90 border border-[#C5D9E8] text-[#17466B]"
                >
                  {subject}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications & Learning heading */}
        <div className="mb-5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-[#C5D9E8] text-xs font-mono uppercase tracking-wider text-[#1C74B4] font-semibold mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>05 // Verified Credentials &amp; Course Completions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E2E49] mb-3">
            Certifications &amp;{" "}
            <span className="italic text-[#2279B8]">Learning</span>
          </h2>
          <p className="text-sm sm:text-base text-[#345978]">
            Continuous learning in cloud computing, software development and
            emerging technologies.
          </p>
        </div>

        {/* Category filters: separate row so the first tab never crowds the heading */}
        <div className="flex justify-start lg:justify-end mb-8">
          <div
            role="tablist"
            aria-label="Filter certificates by category"
            className="flex w-full sm:w-auto max-w-full flex-nowrap items-center gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-white/85 border border-[#C5D9E8] shadow-sm overflow-x-auto overscroll-x-contain"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 whitespace-nowrap px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4] ${
                    active
                      ? "y2k-aqua-btn text-white"
                      : "text-[#2C5372] hover:text-[#0E2E49] hover:bg-[#EAF8FF]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Honesty & Credential Clarity Banner */}
        <div className="mb-8 rounded-2xl bg-[#EAF8FF]/90 border border-[#A9DFFF] px-4 py-3 flex items-center gap-3 text-xs text-[#123D60] shadow-sm">
          <Info className="w-4 h-4 shrink-0 text-[#1F7BC4]" />
          <span>
            Each entry below reflects an authentic completed training course or
            verified digital badge from AWS Training &amp; Certification, Udemy,
            EduPyramids (SINE, IIT Bombay), and IBM SkillsBuild. Course
            completion certificates are clearly labeled separately from
            proctored certification exams.
          </span>
        </div>

        {/* Certificate Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCertificates.map((cert) => (
            <article
              key={cert.id}
              className="y2k-glass-card rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                {/* Brushed Chrome Window Header */}
                <div className="y2k-window-bar px-5 py-2.5 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-[#1B5C8E] truncate">
                    {cert.category.toUpperCase()}
                  </span>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {cert.score && (
                      <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-white text-[#145585] border border-[#8CB9D8]">
                        Score: {cert.score}
                      </span>
                    )}
                    {cert.duration && (
                      <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-white text-[#145585] border border-[#8CB9D8]">
                        {cert.duration}
                      </span>
                    )}
                    {cert.verificationUrl && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#DDF4FF] text-[#114A75] border border-[#75C9F5]">
                        <ShieldCheck className="w-3 h-3 text-[#1D7BC2]" />
                        <span>Verified</span>
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  {/* Clickable Certificate Preview Thumbnail */}
                  <div className="mb-4">
                    <CertificatePreviewThumbnail
                      cert={cert}
                      onOpen={openCertificateViewer}
                    />
                  </div>

                  {/* Credential Type Pill */}
                  <div className="mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#EAF8FF] text-[#175787] border border-[#B8DCF2]">
                      <BookOpen className="w-3 h-3 text-[#2684C6]" />
                      <span>{cert.credentialType}</span>
                    </span>
                  </div>

                  {/* Certificate Title & Issuer */}
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0E2E49] leading-snug mb-1">
                    {cert.title}
                  </h3>

                  <div className="text-xs sm:text-sm font-bold text-[#1D74B4] mb-1">
                    {cert.issuer}
                    {cert.instructor ? ` • Instructor: ${cert.instructor}` : ""}
                  </div>

                  <div className="text-xs font-mono font-semibold text-[#476F8E] mb-3">
                    {cert.dateLabel}
                  </div>

                  {/* Highlights / Metadata Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {cert.highlights.map((item) => (
                      <span
                        key={item}
                        className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-white/95 border border-[#C5D9E8] text-[#17466B]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Transparent Course Completion Note */}
                  <p className="text-[11px] leading-relaxed text-[#486D8A]">
                    {cert.note}
                  </p>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3 border-t border-[#C5D9E8] flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => openCertificateViewer(cert)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white y2k-aqua-btn transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4]"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Certificate</span>
                </button>

                {cert.verificationUrl && (
                  <a
                    href={ensureExternalProtocol(cert.verificationUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-[#143D5E] y2k-chrome-btn transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4]"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1F7BC4]" />
                    <span>Verify on Credly</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full-Size Y2K Certificate Lightbox Modal */}
      {activeCertificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#8CB9D8]/50 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-viewer-title"
          onClick={() => setActiveCertificate(null)}
        >
          <div
            className="w-full max-w-4xl y2k-glass-card rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Brushed Chrome Window Header */}
            <div className="y2k-window-bar px-5 sm:px-6 py-3.5 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#75C9F5] border border-[#5AA8D6] shrink-0" />
                <span className="text-xs font-mono font-bold text-[#17486E] truncate">
                  CERTIFICATE_VIEWER // {activeCertificate.fileLabel}
                </span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {filteredCertificates.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => navigateCertificate(-1)}
                      aria-label="Previous certificate"
                      title="Previous certificate (Left Arrow)"
                      className="p-1.5 rounded-full y2k-chrome-btn text-[#143D5E]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateCertificate(1)}
                      aria-label="Next certificate"
                      title="Next certificate (Right Arrow)"
                      className="p-1.5 rounded-full y2k-chrome-btn text-[#143D5E]"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setActiveCertificate(null)}
                  aria-label="Close certificate viewer"
                  className="p-1.5 rounded-full y2k-chrome-btn text-[#143D5E]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Certificate Details Header Strip */}
            <div className="px-5 sm:px-6 py-4 bg-white/85 border-b border-[#C5D9E8] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
              <div>
                <h3
                  id="cert-viewer-title"
                  className="text-base sm:text-lg font-extrabold text-[#0E2E49]"
                >
                  {activeCertificate.title}
                </h3>
                <p className="text-xs font-semibold text-[#1D74B4]">
                  {activeCertificate.issuer} • {activeCertificate.dateLabel}
                  {activeCertificate.score
                    ? ` • Score: ${activeCertificate.score}`
                    : ""}
                  {activeCertificate.duration
                    ? ` • ${activeCertificate.duration}`
                    : ""}
                </p>
                {activeCertificate.credentialId && (
                  <p className="text-[11px] font-mono text-[#4B708E] mt-0.5">
                    Certificate ID: {activeCertificate.credentialId}
                  </p>
                )}
              </div>

              {/* Switch between PDF & Badge/Image when both exist */}
              {activeCertificate.fullPdfUrl &&
                activeCertificate.fullImageUrl && (
                  <div className="inline-flex items-center gap-1.5 p-1 rounded-full bg-[#EAF8FF] border border-[#C5D9E8] self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() => setViewerMode("pdf")}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        viewerMode === "pdf"
                          ? "y2k-aqua-btn text-white"
                          : "text-[#1B537D] hover:bg-white/70"
                      }`}
                    >
                      Certificate PDF
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewerMode("image")}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                        viewerMode === "image"
                          ? "y2k-aqua-btn text-white"
                          : "text-[#1B537D] hover:bg-white/70"
                      }`}
                    >
                      {activeCertificate.id === "ibm-ml-data-science"
                        ? "Credly Badge"
                        : "Image View"}
                    </button>
                  </div>
                )}
            </div>

            {/* Embedded Full-Size Document / Image Canvas */}
            <div className="flex-1 overflow-auto bg-gradient-to-b from-[#EAF8FF] to-[#FFFFFF] p-4 sm:p-6 flex items-center justify-center min-h-[340px] sm:min-h-[460px]">
              {viewerMode === "image" && activeCertificate.fullImageUrl ? (
                <img
                  src={safeEncodeUrl(activeCertificate.fullImageUrl)}
                  alt={`${activeCertificate.title} full certificate`}
                  className="max-h-[60vh] w-auto object-contain rounded-2xl border border-[#C5D9E8] bg-white p-2 shadow-lg"
                />
              ) : (
                <iframe
                  src={safeEncodeUrl(
                    activeCertificate.fullPdfUrl ||
                      activeCertificate.previewSrc,
                  )}
                  title={`${activeCertificate.title} full PDF document`}
                  className="w-full h-[58vh] rounded-2xl border border-[#C5D9E8] bg-white shadow-inner"
                />
              )}
            </div>

            {/* Modal Footer Actions */}
            <div className="px-5 sm:px-6 py-3.5 bg-white/90 border-t border-[#C5D9E8] flex flex-wrap items-center justify-between gap-3 shrink-0">
              <span className="text-xs text-[#456B8A]">
                {activeCertificate.note}
              </span>

              <div className="flex flex-wrap items-center gap-2.5">
                {activeCertificate.verificationUrl && (
                  <a
                    href={ensureExternalProtocol(
                      activeCertificate.verificationUrl,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#143D5E] y2k-chrome-btn"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1F7BC4]" />
                    <span>Verify on Credly</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <a
                  href={safeEncodeUrl(
                    viewerMode === "image" && activeCertificate.fullImageUrl
                      ? activeCertificate.fullImageUrl
                      : activeCertificate.fullPdfUrl ||
                          activeCertificate.previewSrc,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white y2k-aqua-btn"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open Original File</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/**
 * ============================================================================
 * CLOUD & DEVOPS ARCHITECTURE SHOWCASE (Y2K Aqua Console & Pipeline Simulator)
 * Workflow: Developer -> GitHub -> Jenkins -> Terraform -> AWS -> Deployment
 * ============================================================================
 */
const PipelineShowcaseSection = () => {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [isSimulating, setIsSimulating] = useState(false);

  const stages = PORTFOLIO_CONFIG.pipelineStages || [];
  const currentStage = stages[activeStageIdx] || stages[0];

  useEffect(() => {
    if (!isSimulating || stages.length === 0) return;
    const timer = setInterval(() => {
      setActiveStageIdx((prev) => {
        if (prev >= stages.length - 1) {
          setIsSimulating(false);
          return stages.length - 1;
        }
        return prev + 1;
      });
    }, 1150);
    return () => clearInterval(timer);
  }, [isSimulating, stages.length]);

  if (!currentStage) return null;

  const startSimulation = () => {
    setActiveStageIdx(0);
    setIsSimulating(true);
  };

  const getStageIcon = (id) => {
    switch (id) {
      case "developer":
        return Terminal;
      case "github":
        return GitBranch;
      case "jenkins":
        return Workflow;
      case "terraform":
        return Layers;
      case "aws":
        return Cloud;
      default:
        return ShieldCheck;
    }
  };

  return (
    <section id="architecture" className="py-20 sm:py-24 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Simulate Trigger */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-[#C5D9E8] text-xs font-mono uppercase tracking-wider text-[#1C74B4] font-semibold mb-3">
              <Network className="w-3.5 h-3.5" />
              <span>04 // Cloud &amp; DevOps Architecture Showcase</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E2E49] mb-3">
              Automated Cloud{" "}
              <span className="italic text-[#2279B8]">Delivery Pipeline</span>
            </h2>
            <p className="text-sm sm:text-base text-[#345978]">
              Interactive blueprint illustrating how code commits trigger
              automated CI validation, Terraform infrastructure provisioning,
              and AWS cloud deployment.
            </p>
          </div>

          <button
            onClick={startSimulation}
            disabled={isSimulating}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white y2k-aqua-btn disabled:opacity-65 transition-all self-start md:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4]"
          >
            {isSimulating ? (
              <>
                <RotateCcw className="w-4 h-4 animate-spin" />
                <span>Simulating Pipeline...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Simulate Pipeline Run</span>
              </>
            )}
          </button>
        </div>

        {/* Y2K Glass Control Deck */}
        <div className="y2k-glass-card rounded-3xl overflow-hidden">
          <div className="y2k-window-bar px-6 py-3 flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#17486E]">
              PIPELINE_ORCHESTRATOR // DEVELOPER -&gt; GITHUB -&gt; JENKINS
              -&gt; TERRAFORM -&gt; AWS -&gt; DEPLOY
            </span>
            <span className="text-[11px] font-mono font-semibold text-[#1D73B2]">
              STAGE {currentStage.step} OF{" "}
              {String(stages.length).padStart(2, "0")}
            </span>
          </div>

          <div className="p-6 sm:p-8">
            {/* 6-Stage Interactive Pipeline Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
              {stages.map((stage, idx) => {
                const Icon = getStageIcon(stage.id);
                const isSelected = idx === activeStageIdx;
                const isCompleted = idx < activeStageIdx;

                return (
                  <button
                    key={stage.id}
                    onClick={() => {
                      setIsSimulating(false);
                      setActiveStageIdx(idx);
                    }}
                    className={`w-full text-left rounded-2xl p-4 transition-all duration-200 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4] ${
                      isSelected
                        ? "bg-gradient-to-b from-[#FFFFFF] to-[#DDF4FF] border-2 border-[#3C9CE0] shadow-lg shadow-[#75C9F5]/30 scale-[1.02]"
                        : isCompleted
                          ? "bg-white/95 border border-[#75C9F5]"
                          : "bg-white/75 border border-[#C5D9E8] hover:bg-white"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`text-[11px] font-mono font-bold ${
                            isSelected
                              ? "text-[#1873B5]"
                              : isCompleted
                                ? "text-[#2889CC]"
                                : "text-[#557B99]"
                          }`}
                        >
                          STEP {stage.step}
                        </span>
                        <div
                          className={`p-2 rounded-xl ${
                            isSelected
                              ? "y2k-aqua-orb text-white"
                              : isCompleted
                                ? "bg-[#DDF4FF] text-[#1A6EA8]"
                                : "bg-[#F4F8FC] text-[#3B6485] border border-[#C5D9E8]"
                          }`}
                        >
                          <Icon className="w-4 h-4 relative z-10" />
                        </div>
                      </div>

                      <h3 className="text-sm font-extrabold text-[#0E2E49] mb-1">
                        {stage.title}
                      </h3>
                      <p className="text-xs text-[#395F7D]">{stage.subtitle}</p>
                    </div>

                    <div className="mt-4 pt-2.5 border-t border-[#C5D9E8] flex items-center justify-between">
                      <span className="text-[10px] font-mono font-semibold text-[#1B75B5] truncate">
                        {stage.tool}
                      </span>
                      {idx < stages.length - 1 && (
                        <ChevronRight
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isSelected
                              ? "text-[#1B75B5] animate-pulse"
                              : "text-[#8CB9D8]"
                          }`}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Glossy Aqua Progress Tube */}
            <div className="mt-6 mb-6">
              <div className="h-3 w-full rounded-full bg-[#EAF8FF] border border-[#C5D9E8] p-0.5 shadow-inner overflow-hidden">
                <div
                  className="h-full rounded-full y2k-aqua-progress transition-all duration-500"
                  style={{
                    width: `${((activeStageIdx + 1) / stages.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Bright Frosted Aqua & Chrome Console Readout */}
            <div className="rounded-2xl bg-gradient-to-b from-[#FFFFFF] to-[#EAF8FF] border border-[#C5D9E8] p-5 sm:p-6 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-mono font-bold px-3 py-0.5 rounded-full bg-[#DDF4FF] text-[#124A75] border border-[#A9DFFF]">
                      Stage {currentStage.step}: {currentStage.title}
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#3C6585]">
                      {currentStage.tool}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#254966]">
                    {currentStage.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="text-xs font-mono font-semibold text-[#476F8E]">
                      Stage Outputs:
                    </span>
                    {currentStage.artifacts.map((art) => (
                      <span
                        key={art}
                        className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-white border border-[#C5D9E8] text-[#17486E]"
                      >
                        {art}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Soft Frosted Silver/Ice-Blue Terminal Box */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl bg-gradient-to-b from-[#F4F8FC] to-[#DDF4FF] border border-[#8CB9D8] p-4 font-mono text-xs shadow-inner">
                    <div className="flex items-center justify-between text-[10px] text-[#356387] pb-2 mb-2 border-b border-[#C5D9E8]">
                      <span className="font-bold">RUNNER@LINUX-NODE</span>
                      <span className="px-2 py-0.5 rounded-full bg-white text-[#1873B5] font-bold border border-[#C5D9E8]">
                        STATUS: 200 OK
                      </span>
                    </div>
                    <code className="block text-[#0E395C] font-semibold break-words leading-relaxed">
                      {currentStage.command}
                    </code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * GITHUB ACTIVITY & REPOSITORIES SECTION (API-Ready Architecture)
 * ============================================================================
 */
const GitHubSection = ({ onNotify }) => {
  const [repoData, setRepoData] = useState([]);
  const [apiStatus, setApiStatus] = useState("placeholder");

  useEffect(() => {
    const username = PORTFOLIO_CONFIG.personal.githubUsername;
    if (!username || PORTFOLIO_CONFIG.personal.isPlaceholderLinks) {
      setApiStatus("placeholder");
      return;
    }

    let isMounted = true;
    setApiStatus("loading");
    fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=4`,
    )
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API request failed");
        return res.json();
      })
      .then((data) => {
        if (isMounted && Array.isArray(data)) {
          setRepoData(data);
          setApiStatus("loaded");
        }
      })
      .catch(() => {
        if (isMounted) setApiStatus("error");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleProfileClick = (e) => {
    if (PORTFOLIO_CONFIG.personal.isPlaceholderLinks) {
      e.preventDefault();
      onNotify(
        "GitHub profile placeholder — set your real githubUsername & githubUrl in PORTFOLIO_CONFIG to enable live GitHub API syncing.",
      );
    }
  };

  return (
    <section id="github" className="py-20 sm:py-24 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="y2k-glass-card rounded-3xl overflow-hidden">
          <div className="y2k-window-bar px-6 py-3 flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-[#17486E]">
              GITHUB_REPOSITORY_HUB // VERSION CONTROL
            </span>
            <span className="text-[11px] font-mono text-[#2377B5]">
              API-READY
            </span>
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#C5D9E8]">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#1C74B4]">
                  <BrandLogo name="github" className="w-4 h-4" />
                  <span>06 // Open Source &amp; Code Repositories</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0E2E49]">
                  GitHub Activity &amp; Infrastructure Code
                </h2>
                <p className="text-sm max-w-2xl text-[#345978]">
                  All Terraform templates, AWS deployment scripts, PHP/MySQL
                  cloud apps, and Android projects are structured for
                  version-controlled collaboration on GitHub.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="px-4 py-2 rounded-full bg-white border border-[#C5D9E8] font-mono text-xs text-[#164266] shadow-sm">
                  <span className="text-[#5C83A3]">@</span>
                  <span className="font-semibold">
                    {PORTFOLIO_CONFIG.personal.githubUsername}
                  </span>
                  {PORTFOLIO_CONFIG.personal.isPlaceholderLinks && (
                    <span className="ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EAF8FF] text-[#1C74B4]">
                      Placeholder
                    </span>
                  )}
                </div>

                <a
                  href={ensureExternalProtocol(
                    PORTFOLIO_CONFIG.personal.githubUrl,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleProfileClick}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white y2k-aqua-btn transition-all"
                >
                  <BrandLogo name="github" className="w-4 h-4" />
                  <span>View GitHub Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {apiStatus === "loaded" && repoData.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                {repoData.map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-white/90 border border-[#C5D9E8] hover:border-[#4AA8E4] transition-all shadow-sm"
                  >
                    <div className="font-mono text-sm font-bold text-[#1873B5] truncate mb-1.5">
                      {repo.name}
                    </div>
                    <p className="text-xs text-[#355A78] line-clamp-2 mb-3">
                      {repo.description ||
                        "Cloud & software engineering repository."}
                    </p>
                    <div className="text-[11px] font-mono text-[#5B81A0]">
                      {repo.language || "HCL / Code"}
                    </div>
                  </a>
                ))}
              </div>
            ) : (
              <div className="mt-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {PORTFOLIO_CONFIG.projects.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-2xl bg-white/90 border border-[#C5D9E8] p-4 flex flex-col justify-between shadow-sm"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-mono font-bold text-[#1873B5] truncate">
                            {proj.id}
                          </span>
                          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-[#EAF8FF] text-[#1D5F91]">
                            Repo Ready
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-[#355A78] mb-3">
                          {proj.tagline}
                        </p>
                      </div>
                      <div className="text-[11px] font-mono font-semibold text-[#547B99]">
                        Primary: {proj.technologies[0]}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs font-mono text-[#4B708E]">
                  // GitHub REST API hook is pre-wired in GitHubSection and
                  automatically fetches your live public repositories once
                  isPlaceholderLinks is set to false.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * CONTACT SECTION (Web3Forms Direct Relay + Fallback Mailto & Copy Email)
 * ============================================================================
 */
const ContactSection = ({ onNotify }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: "Internship Opportunity",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("idle"); // 'idle' | 'submitting' | 'success' | 'fallback'
  const [copiedEmail, setCopiedEmail] = useState(false);

  const linkedinHref = ensureExternalProtocol(
    PORTFOLIO_CONFIG.personal.linkedinUrl ||
      "https://www.linkedin.com/in/shaikh-arib-bagban-156156294",
  );
  const linkedinLabel = linkedinHref.replace(/^https?:\/\/(www\.)?/, "");

  const githubHref = ensureExternalProtocol(
    PORTFOLIO_CONFIG.personal.githubUrl || "https://github.com/shaikharib300",
  );
  const githubLabel = githubHref.replace(/^https?:\/\/(www\.)?/, "");

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 15) {
      nextErrors.message =
        "Please include a brief message (at least 15 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      setSubmitStatus("idle");
      return;
    }

    const accessKey = PORTFOLIO_CONFIG.personal.web3formsAccessKey;
    if (!accessKey || accessKey === "PASTE_YOUR_WEB3FORMS_ACCESS_KEY_HERE") {
      setSubmitStatus("fallback");
      onNotify(
        "Add your Web3Forms access key in portfolio.config.js to enable direct sending, or use the email button below.",
      );
      return;
    }

    setSubmitStatus("submitting");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Portfolio - ${formData.inquiryType}] from ${formData.name}`,
          from_name: formData.name,
          email: formData.email,
          inquiry_type: formData.inquiryType,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitStatus("success");
        onNotify(
          "Message delivered! Thank you for reaching out—I will reply shortly.",
        );
        setFormData({
          name: "",
          email: "",
          inquiryType: "Internship Opportunity",
          message: "",
        });
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch {
      setSubmitStatus("fallback");
      onNotify(
        "Network delivery failed. You can still send your message using the pre-filled email button below.",
      );
    }
  };

  const handleCopyEmail = async () => {
    const emailText = PORTFOLIO_CONFIG.personal.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(emailText);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = emailText;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      setCopiedEmail(true);
      onNotify("Email address copied to clipboard.");
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      onNotify(`Email address: ${emailText}`);
    }
  };

  const mailtoHref = `mailto:${PORTFOLIO_CONFIG.personal.email}?subject=${encodeURIComponent(
    `[${formData.inquiryType}] from ${formData.name || "Recruiter / Connection"}`,
  )}&body=${encodeURIComponent(
    `Hi Shaikh Arib Bagwan,\n\n${formData.message}\n\nBest regards,\n${formData.name}\n${formData.email}`,
  )}`;

  return (
    <section id="contact" className="py-20 sm:py-24 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-[#C5D9E8] text-xs font-mono uppercase tracking-wider text-[#1C74B4] font-semibold mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>07 // Communication Terminal</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E2E49] mb-3">
            Let&apos;s Connect on{" "}
            <span className="italic text-[#2279B8]">
              Cloud &amp; DevOps Opportunities
            </span>
          </h2>
          <p className="text-sm sm:text-base text-[#345978]">
            I am a motivated fresher actively seeking{" "}
            <span className="text-[#166FB0] font-bold">
              Cloud Engineering and DevOps internships or entry-level
              opportunities
            </span>
            . Feel free to reach out regarding roles, projects, or technical
            discussions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Details Card */}
          <div className="lg:col-span-5">
            <div className="y2k-glass-card rounded-3xl overflow-hidden">
              <div className="y2k-window-bar px-6 py-3">
                <span className="text-xs font-mono font-bold text-[#17486E]">
                  DIRECT_CHANNELS.INF
                </span>
              </div>

              <div className="p-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-2xl y2k-aqua-orb text-white shrink-0">
                    <MapPin className="w-5 h-5 relative z-10" />
                  </div>
                  <div>
                    <div className="text-xs font-mono font-bold uppercase text-[#4B708E]">
                      Location
                    </div>
                    <div className="text-sm font-bold text-[#0E2E49] mt-0.5">
                      {PORTFOLIO_CONFIG.personal.location}
                    </div>
                    <div className="text-xs text-[#436886] mt-0.5">
                      Open to Remote &amp; On-Site Roles
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-2xl y2k-aqua-orb text-white shrink-0">
                    <Mail className="w-5 h-5 relative z-10" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-mono font-bold uppercase text-[#4B708E]">
                      Email
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-sm font-mono font-semibold text-[#113757] truncate">
                        {PORTFOLIO_CONFIG.personal.email}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="p-1.5 rounded-full y2k-chrome-btn text-[#17486E] shrink-0"
                      >
                        {copiedEmail ? (
                          <Check className="w-3.5 h-3.5 text-[#1B75B5]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-2xl y2k-aqua-orb text-white shrink-0">
                    <BrandLogo
                      name="linkedin"
                      className="w-5 h-5 relative z-10"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-mono font-bold uppercase text-[#4B708E]">
                      LinkedIn
                    </div>
                    <a
                      href={linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-[#1A73B4] hover:underline mt-0.5 inline-block break-all"
                    >
                      {linkedinLabel}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-2xl y2k-aqua-orb text-white shrink-0">
                    <BrandLogo
                      name="github"
                      className="w-5 h-5 relative z-10"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-mono font-bold uppercase text-[#4B708E]">
                      GitHub
                    </div>
                    <a
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-[#1A73B4] hover:underline mt-0.5 inline-block break-all"
                    >
                      {githubLabel}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Glossy Y2K Message Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="y2k-glass-card rounded-3xl overflow-hidden"
            >
              <div className="y2k-window-bar px-6 py-3 flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-[#17486E]">
                  COMPOSE_DISPATCH.MSG
                </span>
                <span className="text-[11px] font-mono text-[#2A79B5]">
                  DIRECT RELAY
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-[#1C4B70] mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: "" });
                      }}
                      placeholder="e.g., Priya Sharma"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/95 border border-[#B5CFE3] text-sm text-[#0E2E49] placeholder-[#7FA2BE] shadow-inner focus:outline-none focus:ring-2 focus:ring-[#4AA8E4]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#B8324F] font-medium flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-[#1C4B70] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      placeholder="you@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/95 border border-[#B5CFE3] text-sm text-[#0E2E49] placeholder-[#7FA2BE] shadow-inner focus:outline-none focus:ring-2 focus:ring-[#4AA8E4]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#B8324F] font-medium flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-xs font-mono font-bold uppercase tracking-wider text-[#1C4B70] mb-2"
                  >
                    Opportunity / Topic
                  </label>
                  <select
                    id="contact-type"
                    value={formData.inquiryType}
                    onChange={(e) =>
                      setFormData({ ...formData, inquiryType: e.target.value })
                    }
                    className="w-full px-4 py-2.5 rounded-xl bg-white/95 border border-[#B5CFE3] text-sm text-[#0E2E49] shadow-inner focus:outline-none focus:ring-2 focus:ring-[#4AA8E4]"
                  >
                    <option value="Internship Opportunity">
                      Cloud / DevOps Internship
                    </option>
                    <option value="Entry-Level Role">
                      Entry-Level Cloud / DevOps Role
                    </option>
                    <option value="Project Collaboration">
                      Technical Project Collaboration
                    </option>
                    <option value="General Inquiry">General Networking</option>
                  </select>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-[#1C4B70]"
                    >
                      Message *
                    </label>
                    <span className="text-[11px] font-mono text-[#5B81A0]">
                      {formData.message.trim().length} / 15+ chars
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: "" });
                    }}
                    placeholder="Share details about the internship, role, or cloud project..."
                    className="w-full px-4 py-3 rounded-xl bg-white/95 border border-[#B5CFE3] text-sm text-[#0E2E49] placeholder-[#7FA2BE] shadow-inner focus:outline-none focus:ring-2 focus:ring-[#4AA8E4]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#B8324F] font-medium flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {submitStatus === "success" && (
                  <div className="p-4 rounded-2xl bg-[#EAF8FF] border border-[#75C9F5] flex items-start gap-2.5 text-xs sm:text-sm text-[#103859]">
                    <CheckCircle2 className="w-4 h-4 text-[#2381C4] shrink-0 mt-0.5" />
                    <div>
                      <strong>Message Sent!</strong> Your inquiry has been
                      delivered directly to {PORTFOLIO_CONFIG.personal.email}. I
                      will get back to you soon.
                    </div>
                  </div>
                )}

                {submitStatus === "fallback" && (
                  <div className="p-4 rounded-2xl bg-[#EAF8FF] border border-[#75C9F5] space-y-3">
                    <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#103859]">
                      <AlertCircle className="w-4 h-4 text-[#2381C4] shrink-0 mt-0.5" />
                      <div>
                        <strong>Direct Mail Relay Unavailable:</strong> Send
                        your pre-filled message directly via your default email
                        app:
                      </div>
                    </div>
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold text-white y2k-aqua-btn"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open Pre-Filled Email Client</span>
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-[#4B708E]">
                    Direct delivery to {PORTFOLIO_CONFIG.personal.email}
                  </span>
                  <button
                    type="submit"
                    disabled={submitStatus === "submitting"}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white y2k-aqua-btn disabled:opacity-65 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4]"
                  >
                    {submitStatus === "submitting" ? (
                      <>
                        <RotateCcw className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * ============================================================================
 * RESUME DOWNLOAD / PLACEHOLDER MODAL (Y2K Aqua Window)
 * ============================================================================
 */
const ResumeModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const hasRealPdf = Boolean(PORTFOLIO_CONFIG.personal.resumePdfUrl);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#8CB9D8]/45 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg y2k-glass-card rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="y2k-window-bar px-6 py-3.5 flex items-center justify-between">
          <span className="text-xs font-mono font-bold text-[#17486E]">
            RESUME_PACKAGE.PDF
          </span>
          <button
            onClick={onClose}
            aria-label="Close resume dialog"
            className="p-1.5 rounded-full y2k-chrome-btn text-[#143D5E]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-2xl y2k-aqua-orb text-white">
              <FileText className="w-5 h-5 relative z-10" />
            </div>
            <div>
              <h3
                id="resume-modal-title"
                className="text-lg font-extrabold text-[#0E2E49]"
              >
                Resume — {PORTFOLIO_CONFIG.personal.name}
              </h3>
              <p className="text-xs font-mono font-semibold text-[#1E76B6]">
                {PORTFOLIO_CONFIG.personal.headline}
              </p>
            </div>
          </div>

          {hasRealPdf ? (
            <div className="space-y-4">
              <p className="text-sm text-[#2D5270]">
                Your resume PDF is configured and ready for download.
              </p>
              <a
                href={safeEncodeUrl(PORTFOLIO_CONFIG.personal.resumePdfUrl)}
                download="Shaikh_Arib_Bagwan_Resume.pdf"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold text-white y2k-aqua-btn"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Resume</span>
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#EAF8FF] border border-[#A9DFFF] text-xs sm:text-sm leading-relaxed text-[#143D5E]">
                <p className="font-bold text-[#1873B5] mb-1">
                  Resume PDF Placeholder Active
                </p>
                <p>
                  No resume PDF file has been attached yet. To enable instant
                  one-click PDF downloads, place your resume file inside your
                  project&apos;s{" "}
                  <code className="font-mono font-bold text-[#104A78]">
                    public/
                  </code>{" "}
                  directory and set{" "}
                  <code className="font-mono font-bold text-[#104A78]">
                    resumePdfUrl
                  </code>{" "}
                  in{" "}
                  <code className="font-mono font-bold text-[#104A78]">
                    PORTFOLIO_CONFIG
                  </code>
                  .
                </p>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-full text-sm font-bold y2k-aqua-btn text-white"
                >
                  Got It
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/**
 * ============================================================================
 * FOOTER COMPONENT (Bright Pearl & Chrome Y2K Footer)
 * ============================================================================
 */
const Footer = ({ onNotify }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSocialClick = (e, label) => {
    if (PORTFOLIO_CONFIG.personal.isPlaceholderLinks) {
      e.preventDefault();
      onNotify(
        `${label} placeholder link — update PORTFOLIO_CONFIG.personal.${label.toLowerCase()}Url with your profile URL.`,
      );
    }
  };

  return (
    <footer className="relative z-10 border-t border-[#C5D9E8] bg-gradient-to-b from-[#F4F8FC] to-[#EAF8FF] py-10 text-[#2E5473]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full y2k-aqua-orb text-white font-mono text-xs font-bold shrink-0">
            <span className="relative z-10">SAB</span>
          </span>
          <span className="text-xs sm:text-sm font-medium text-center sm:text-left">
            © {new Date().getFullYear()}{" "}
            <strong className="text-[#0E2E49]">
              {PORTFOLIO_CONFIG.personal.name}
            </strong>
            .
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#about"
            className="text-xs font-semibold hover:text-[#1873B5] transition-colors"
          >
            About
          </a>
          <a
            href="#skills"
            className="text-xs font-semibold hover:text-[#1873B5] transition-colors"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="text-xs font-semibold hover:text-[#1873B5] transition-colors"
          >
            Projects
          </a>
          <a
            href="#architecture"
            className="text-xs font-semibold hover:text-[#1873B5] transition-colors"
          >
            Pipeline
          </a>
          <a
            href="#certifications"
            className="text-xs font-semibold hover:text-[#1873B5] transition-colors"
          >
            Certifications
          </a>
          <a
            href="#contact"
            className="text-xs font-semibold hover:text-[#1873B5] transition-colors"
          >
            Contact
          </a>

          <div className="flex items-center gap-2 pl-1">
            <a
              href={ensureExternalProtocol(PORTFOLIO_CONFIG.personal.githubUrl)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleSocialClick(e, "GitHub")}
              aria-label="GitHub Profile"
              className="p-2 rounded-full y2k-chrome-btn text-[#163F61] hover:text-[#2381C4] transition-all"
            >
              <BrandLogo name="github" className="w-4 h-4" />
            </a>
            <a
              href={ensureExternalProtocol(
                PORTFOLIO_CONFIG.personal.linkedinUrl,
              )}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => handleSocialClick(e, "LinkedIn")}
              aria-label="LinkedIn Profile"
              className="p-2 rounded-full y2k-chrome-btn text-[#163F61] hover:text-[#2381C4] transition-all"
            >
              <BrandLogo name="linkedin" className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full y2k-chrome-btn text-xs font-bold text-[#143D5E] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4AA8E4]"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#2381C4]" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

/**
 * ============================================================================
 * MAIN APP COMPONENT
 * ============================================================================
 */
export default function App() {
  const [skyMode, setSkyMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem("sab_y2k_sky_mode");
      return saved === "pearl" ? "pearl" : "aqua";
    } catch {
      return "aqua";
    }
  });
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const handleToggleSkyMode = () => {
    setSkyMode((prev) => {
      const next = prev === "aqua" ? "pearl" : "aqua";
      try {
        window.localStorage.setItem("sab_y2k_sky_mode", next);
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "skills",
      "projects",
      "architecture",
      "certifications",
      "contact",
    ];
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      if (docHeight > 0) {
        setScrollProgress((window.scrollY / docHeight) * 100);
      }

      // If near bottom of page, activate Contact cleanly
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveSection("contact");
        return;
      }

      const scrollPos = window.scrollY + 150;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setResumeModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const triggerToast = (msg) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(""), 5500);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const handleOpenResume = () => {
    if (PORTFOLIO_CONFIG.personal.resumePdfUrl) {
      const link = document.createElement("a");
      link.href = safeEncodeUrl(PORTFOLIO_CONFIG.personal.resumePdfUrl);
      link.download = "Shaikh_Arib_Bagwan_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setResumeModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen relative antialiased selection:bg-[#A9DFFF] selection:text-[#0E2E49] text-[#10304B]">
      {/* Classic Early-2000s Soft Y2K Aqua, Chrome & Translucent Glass Styles */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        @keyframes dashFlow {
          to {
            stroke-dashoffset: -22;
          }
        }

        @keyframes y2kFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        /* Floating Translucent Navigation Bar */
        .y2k-nav-bar {
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.88) 0%,
            rgba(234, 248, 255, 0.78) 52%,
            rgba(221, 244, 255, 0.84) 100%
          );
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid #C5D9E8;
          box-shadow:
            0 10px 28px -6px rgba(140, 185, 216, 0.34),
            inset 0 1px 0 0 rgba(255, 255, 255, 0.98);
        }

        /* Translucent White & Pale-Blue Glass Panels */
        .y2k-glass-card {
          background: linear-gradient(
            165deg,
            rgba(255, 255, 255, 0.88) 0%,
            rgba(244, 248, 252, 0.78) 50%,
            rgba(234, 248, 255, 0.72) 100%
          );
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid #C5D9E8;
          box-shadow:
            0 14px 34px -10px rgba(140, 185, 216, 0.28),
            inset 0 1px 0 0 rgba(255, 255, 255, 0.96);
        }

        /* Classic Early-2000s Brushed Chrome Window Header Bar */
        .y2k-window-bar {
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.95) 0%,
            rgba(221, 244, 255, 0.82) 52%,
            rgba(234, 248, 255, 0.9) 100%
          );
          border-bottom: 1px solid #C5D9E8;
        }

        /* Classic Mac OS X Aqua Glossy Gel Button */
        .y2k-aqua-btn {
          position: relative;
          overflow: hidden;
          background: linear-gradient(
            180deg,
            #96DCFF 0%,
            #5DBDF2 48%,
            #3A9EE0 52%,
            #75C9F5 100%
          );
          border: 1px solid #59AEDF;
          box-shadow:
            0 6px 18px -3px rgba(68, 162, 224, 0.45),
            inset 0 1px 1px rgba(255, 255, 255, 0.95);
          text-shadow: 0 1px 1px rgba(16, 66, 105, 0.35);
        }
        .y2k-aqua-btn::before {
          content: '';
          position: absolute;
          top: 2px;
          left: 8%;
          right: 8%;
          height: 44%;
          border-radius: 9999px;
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.78) 0%,
            rgba(255, 255, 255, 0.12) 100%
          );
          pointer-events: none;
        }
        .y2k-aqua-btn:hover {
          filter: brightness(1.04);
          transform: translateY(-1px);
          box-shadow:
            0 9px 22px -3px rgba(68, 162, 224, 0.55),
            inset 0 1px 1px rgba(255, 255, 255, 1);
        }

        /* Brushed Chrome & Pearl Secondary Glossy Button */
        .y2k-chrome-btn {
          position: relative;
          background: linear-gradient(
            180deg,
            #FFFFFF 0%,
            #F4F8FC 48%,
            #DDF4FF 52%,
            #F4F8FC 100%
          );
          border: 1px solid #B6CFE2;
          box-shadow:
            0 4px 12px -2px rgba(140, 185, 216, 0.28),
            inset 0 1px 0 rgba(255, 255, 255, 1);
        }
        .y2k-chrome-btn:hover {
          border-color: #75C9F5;
          transform: translateY(-1px);
        }

        /* Active Navigation Aqua Gel Pill */
        .y2k-aqua-pill {
          background: linear-gradient(
            180deg,
            #FFFFFF 0%,
            #DDF4FF 48%,
            #A9DFFF 100%
          );
          border: 1px solid #8CB9D8;
          box-shadow:
            0 2px 8px rgba(117, 201, 245, 0.32),
            inset 0 1px 0 rgba(255, 255, 255, 0.95);
        }

        /* 3D Glossy Aqua Orb Badge */
        .y2k-aqua-orb {
          position: relative;
          overflow: hidden;
          background: radial-gradient(
            circle at 32% 28%,
            #A9DFFF 0%,
            #55B6EE 52%,
            #2984C4 100%
          );
          border: 1px solid #75C9F5;
          box-shadow:
            0 4px 12px rgba(72, 165, 226, 0.38),
            inset 0 1px 2px rgba(255, 255, 255, 0.9);
        }
        .y2k-aqua-orb::before {
          content: '';
          position: absolute;
          top: 2px;
          left: 16%;
          right: 16%;
          height: 42%;
          border-radius: 9999px;
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.85) 0%,
            rgba(255, 255, 255, 0.08) 100%
          );
        }

        /* Glossy Progress Bar Fill */
        .y2k-aqua-progress {
          background: linear-gradient(
            180deg,
            #A9DFFF 0%,
            #59B8EE 48%,
            #3597D8 52%,
            #75C9F5 100%
          );
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9);
        }

        /* Metallic Silver & Soft Blue Chrome Hero Headline */
        .y2k-chrome-headline {
          background: linear-gradient(
            180deg,
            #2A7BB8 0%,
            #5AB4EC 34%,
            #133D61 52%,
            #348AC7 84%,
            #75C9F5 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 2px 6px rgba(140, 185, 216, 0.42));
        }
      `}</style>

      {/* Bright Sky-Blue & Pearl Y2K Atmosphere Layer */}
      <Y2KAmbientAtmosphere skyMode={skyMode} />

      <div className="relative z-10">
        <Navbar
          skyMode={skyMode}
          toggleSkyMode={handleToggleSkyMode}
          activeSection={activeSection}
          onOpenResume={handleOpenResume}
          scrollProgress={scrollProgress}
        />

        <main>
          <HeroSection
            onOpenResume={handleOpenResume}
            onNotify={triggerToast}
          />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onNotify={triggerToast} />
          <PipelineShowcaseSection />
          <EducationCertsSection />
          <GitHubSection onNotify={triggerToast} />
          <ContactSection onNotify={triggerToast} />
        </main>

        <Footer onNotify={triggerToast} />
      </div>

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />

      {/* Glossy Y2K Notification Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-md rounded-2xl y2k-glass-card px-4 py-3.5 shadow-xl flex items-start gap-3"
        >
          <Info className="w-4 h-4 text-[#1E76B6] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm leading-relaxed text-[#113757] flex-1">
            {toastMessage}
          </p>
          <button
            onClick={() => setToastMessage("")}
            aria-label="Dismiss notification"
            className="text-[#4B708E] hover:text-[#0E2E49]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}