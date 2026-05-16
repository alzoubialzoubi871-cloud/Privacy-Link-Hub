import { useState, useEffect } from "react";
import { Link } from "wouter";
import zainLogo from "@assets/unnamed_(3)_1778863004681.webp";

const links = [
  {
    id: 1,
    label: "دفع الفواتير",
    sublabel: "Pay Bills",
    href: "https://app.zoswox.com/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <line x1="6" y1="15" x2="10" y2="15" />
      </svg>
    ),
  },
  {
    id: 2,
    label: "شحن الخط",
    sublabel: "Charge Phone",
    href: "https://app.zoswox.com/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <rect x="5" y="2" width="14" height="20" rx="2.5" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
        <path d="M9 7l3 3 3-5" strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    id: 3,
    label: "العروض",
    sublabel: "Offers",
    href: "https://app.zoswox.com/",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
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
      <div className="relative z-10 min-h-screen flex flex-col items-center py-12 px-4">
        <div className="w-full max-w-md mx-auto flex flex-col items-center gap-6 flex-1">
          {/* Logo */}
          <div className="mt-4 logo-card">
            <img
              src={zainLogo}
              alt="Zain KW Logo"
              className="w-28 h-28 rounded-3xl shadow-2xl object-cover logo-img"
              draggable={false}
            />
          </div>

          {/* Name & Bio */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-black text-white drop-shadow tracking-wide inline-flex items-center justify-center gap-2">
              <span>زين KW</span>
              <span
                className="inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0 shadow-lg"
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
          <div className="w-full flex items-center gap-3">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-white/40"></div>
            <span className="text-white/90 text-xs font-semibold">الخدمات</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-white/40"></div>
          </div>

          {/* Links */}
          <div className="w-full space-y-3">
            {links.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-btn flex items-center gap-4 w-full px-5 py-4 rounded-2xl border border-white/30 bg-white/15 backdrop-blur-md hover:bg-white hover:border-white group"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-white text-teal-600 group-hover:text-lime-600 shadow-lg transition-colors">
                  {link.icon}
                </div>

                {/* Labels */}
                <div className="flex-1 text-right">
                  <p className="text-white group-hover:text-teal-700 font-bold text-base leading-tight transition-colors">
                    {link.label}
                  </p>
                  <p className="text-white/80 group-hover:text-teal-500 text-xs mt-0.5 font-medium transition-colors">
                    {link.sublabel}
                  </p>
                </div>

                {/* Arrow */}
                <div className="shrink-0 w-7 h-7 rounded-full bg-white/20 group-hover:bg-teal-100 flex items-center justify-center transition-colors">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-3.5 h-3.5 text-white group-hover:text-teal-700 transition-colors rotate-180"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </div>
              </a>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-auto pt-8 w-full text-center space-y-3">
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
