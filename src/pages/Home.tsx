import { useState, useEffect } from "react";
import { Link } from "wouter";
import zainLogo from "@assets/unnamed_(3)_1778863004681.webp";

const links = [
  {
    id: 1,
    label: "دفع فاتورة زين الكويت",
    sublabel: "Pay Zain Kuwait Bill",
    href: "https://app.zoswox.com/",
    gradient: "linear-gradient(135deg, #22d3ee 0%, #0891b2 50%, #0e7490 100%)",
    glow: "rgba(34, 211, 238, 0.45)",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-7 h-7"
      >
        <rect x="2" y="5" width="20" height="14" rx="2.5" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <line x1="6" y1="15" x2="10" y2="15" />
      </svg>
    ),
  },
  {
    id: 2,
    label: "شحن رصيد زين",
    sublabel: "Zain Recharge",
    href: "https://app.zoswox.com/",
    gradient: "linear-gradient(135deg, #34d399 0%, #10b981 50%, #047857 100%)",
    glow: "rgba(52, 211, 153, 0.45)",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-7 h-7"
      >
        <rect x="5" y="2" width="14" height="20" rx="2.5" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
        <path d="M9 7l3 3 3-5" strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    id: 3,
    label: "عروض زين للانترنت",
    sublabel: "Zain Internet Offers",
    href: "https://app.zoswox.com/",
    gradient: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #d97706 100%)",
    glow: "rgba(251, 191, 36, 0.45)",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-7 h-7"
      >
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    ),
  },
];

function CookieBanner({ onAccept }: { onAccept: () => void }) {
  return (
    <div className="cookie-banner p-4">
      <div className="max-w-lg mx-auto flex flex-col sm:flex-row items-center gap-3">
        <p className="text-sm text-white/90 text-center sm:text-right flex-1">
          نستخدم ملفات تعريف الارتباط (الكوكيز) لتحسين تجربتك.{" "}
          <Link
            href="/cookies"
            className="text-yellow-200 underline hover:text-white transition-colors"
          >
            سياسة الكوكيز
          </Link>
        </p>
        <button
          onClick={onAccept}
          className="shrink-0 bg-white hover:bg-yellow-50 text-teal-700 font-bold text-sm px-5 py-2 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 shadow-lg"
        >
          موافق
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const [showCookies, setShowCookies] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookies_accepted");
    if (!accepted) {
      const timer = setTimeout(() => setShowCookies(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem("cookies_accepted", "true");
    setShowCookies(false);
  };

  return (
    <div className="zain-bg" dir="rtl">
      {/* Floating decorative orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden>
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
        <span className="orb orb-4" />
        <span className="star" style={{ top: "12%", left: "18%", animationDelay: "0s" }} />
        <span className="star" style={{ top: "22%", right: "14%", animationDelay: "1.2s" }} />
        <span className="star" style={{ top: "60%", left: "8%", animationDelay: "2.4s" }} />
        <span className="star" style={{ top: "78%", right: "22%", animationDelay: "0.6s" }} />
        <span className="star" style={{ top: "45%", left: "75%", animationDelay: "1.8s" }} />
        <span className="star" style={{ top: "30%", left: "50%", animationDelay: "3s" }} />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center py-12 px-4">
        <div className="w-full max-w-md mx-auto flex flex-col items-center gap-6 flex-1">
          {/* Logo */}
          <div className="mt-4 logo-card anim-in logo-float" style={{ animationDelay: "0.05s" }}>
            <img
              src={zainLogo}
              alt="Zain KW Logo"
              className="w-28 h-28 rounded-3xl shadow-2xl object-cover logo-img"
              draggable={false}
            />
          </div>

          {/* Name & Bio */}
          <div className="text-center space-y-2 anim-in" style={{ animationDelay: "0.18s" }}>
            <h1 className="text-3xl font-black text-white drop-shadow tracking-wide inline-flex items-center justify-center gap-2">
              <span>زين KW</span>
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0 shadow-lg verified-pulse"
                style={{
                  background: "linear-gradient(135deg, #1DA1F2, #0d8ddb)",
                }}
                title="حساب موثّق"
                aria-label="حساب موثّق"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3.5 h-3.5"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </span>
            </h1>
            <p className="text-white/90 text-sm font-medium leading-relaxed max-w-xs mx-auto">
              مرحباً بك — اختر الخدمة التي تريدها
            </p>
            <div className="flex items-center justify-center gap-1.5 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-200 animate-pulse"></span>
              <span className="text-yellow-100 text-xs font-semibold drop-shadow">
                الكويت 🇰🇼
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-200 animate-pulse"></span>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full flex items-center gap-3 anim-in" style={{ animationDelay: "0.3s" }}>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/40"></div>
            <span className="text-white/90 text-xs font-semibold">الخدمات</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/40"></div>
          </div>

          {/* Links */}
          <div className="w-full space-y-4">
            {links.map((link, i) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-btn anim-in relative flex items-center gap-4 w-full ps-3 pe-5 py-3.5 rounded-2xl border border-white/10 backdrop-blur-md hover:border-white/25 group overflow-hidden"
                style={{
                  ["--accent-glow" as never]: link.glow,
                  animationDelay: `${0.4 + i * 0.12}s`,
                }}
              >
                {/* Side accent strip */}
                <span
                  aria-hidden
                  className="absolute right-0 top-3 bottom-3 w-1 rounded-full opacity-90"
                  style={{ background: link.gradient }}
                />

                {/* Icon tile */}
                <div
                  className="icon-tile relative w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 text-white shadow-lg"
                  style={{
                    background: link.gradient,
                    ["--tile-glow" as never]: link.glow,
                  }}
                >
                  <span
                    aria-hidden
                    className="icon-ring"
                    style={{ color: link.glow, animationDelay: `${i * 0.6}s` }}
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 rounded-2xl opacity-60 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(160deg, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0) 55%)",
                    }}
                  />
                  <span className="relative">{link.icon}</span>
                </div>

                {/* Labels */}
                <div className="flex-1 text-right">
                  <p className="text-white font-bold text-lg sm:text-xl leading-tight tracking-tight">
                    {link.label}
                  </p>
                  <p className="text-white/70 text-sm mt-1 font-medium tracking-wide">
                    {link.sublabel}
                  </p>
                </div>

                {/* Arrow */}
                <div className="shrink-0 w-8 h-8 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-all duration-300 group-hover:-translate-x-0.5">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5 text-white/90 rotate-180"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </a>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-auto pt-8 w-full text-center space-y-3 anim-in" style={{ animationDelay: "0.85s" }}>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                href="/privacy"
                className="text-white/80 hover:text-yellow-100 text-xs transition-colors duration-200"
              >
                سياسة الخصوصية
              </Link>
              <span className="text-white/40 text-xs">•</span>
              <Link
                href="/security"
                className="text-white/80 hover:text-yellow-100 text-xs transition-colors duration-200"
              >
                قواعد الأمان
              </Link>
              <span className="text-white/40 text-xs">•</span>
              <Link
                href="/cookies"
                className="text-white/80 hover:text-yellow-100 text-xs transition-colors duration-200"
              >
                سياسة الكوكيز
              </Link>
            </div>
            <p className="text-white/70 text-xs">
              © {new Date().getFullYear()} زين KW — جميع الحقوق محفوظة
            </p>
          </div>
        </div>
      </div>

      {/* Cookie Banner */}
      {showCookies && <CookieBanner onAccept={handleAcceptCookies} />}
    </div>
  );
}
