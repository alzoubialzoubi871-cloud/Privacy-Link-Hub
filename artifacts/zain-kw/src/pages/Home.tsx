import { Link2Icon } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "wouter";
const links =[
  {
    id:1,
    label: "الدفع السريع",
    sublabel: "الدفع الشريع - الدفع الإلكتروني",
    href: "#",
       icon:  <Link2Icon/>
  },
  {
    id:2,
    label: "د",
    sublabel: "الدفع الشريع - الدفع الإلكتروني",
    href: "#",
       icon:  <Link2Icon/>
  },
  {
    id:3,
    label: "الدفع السريع",
    sublabel: "الدفع الشريع - الدفع الإلكتروني",
    href: "#",
       icon:  <Link2Icon/>
  }
]
function CookieBanner({ onAccept }: { onAccept: () => void }) {
  return (
    <div className="cookie-banner p-4">
      <div className="max-w-lg mx-auto flex flex-col sm:flex-row items-center gap-3">
        <p className="text-sm text-gray-300 text-center sm:text-right flex-1">
          نستخدم ملفات تعريف الارتباط (الكوكيز) لتحسين تجربتك.{" "}
          <Link href="/cookies" className="text-yellow-400 underline hover:text-yellow-300 transition-colors">
            سياسة الكوكيز
          </Link>
        </p>
        <button
          onClick={onAccept}
          className="shrink-0 bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold text-sm px-5 py-2 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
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
    <div className="gradient-bg" dir="rtl">
      <div className="relative z-10 min-h-screen flex flex-col items-center py-12 px-4">
        <div className="w-full max-w-md mx-auto flex flex-col items-center gap-6 flex-1">

          {/* Avatar */}
          <div className="mt-4 avatar-ring">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 via-yellow-600 to-amber-800 flex items-center justify-center text-4xl font-black text-white select-none shadow-2xl">
              ز
            </div>
          </div>

          {/* Name & Bio */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-black gold-text tracking-wide">
              زين KW
            </h1>
            <p className="text-gray-300 text-sm font-medium leading-relaxed max-w-xs mx-auto">
              مرحباً بك في صفحتي الرسمية — اتواصل معي عبر المنصات التالية
            </p>
            <div className="flex items-center justify-center gap-1.5 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse"></span>
              <span className="text-yellow-400 text-xs font-semibold">الكويت 🇰🇼</span>
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse"></span>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full flex items-center gap-3">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-yellow-500/30"></div>
            <span className="text-yellow-500/60 text-xs">روابطي</span>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-yellow-500/30"></div>
          </div>

          {/* Links */}
          <div className="w-full space-y-3">
            {links.map((link, index) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-btn flex items-center gap-4 w-full px-5 py-3.5 rounded-2xl border border-white/8 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-yellow-500/30 group"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                {/* Icon */}
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${link.iconBg} ${link.iconColor} shadow-lg`}>
                  {link.icon}
                </div>

                {/* Labels */}
                <div className="flex-1 text-right">
                  <p className="text-white font-bold text-sm leading-tight">{link.label}</p>
                  <p className="text-gray-400 text-xs mt-0.5 font-medium">{link.sublabel}</p>
                </div>

                {/* Arrow */}
                <div className="shrink-0 w-7 h-7 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-yellow-500/20 transition-colors">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-gray-400 group-hover:text-yellow-400 transition-colors rotate-180">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </div>
              </a>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-auto pt-8 w-full text-center space-y-3">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link href="/privacy" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors duration-200">
                سياسة الخصوصية
              </Link>
              <span className="text-gray-600 text-xs">•</span>
              <Link href="/security" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors duration-200">
                قواعد الأمان
              </Link>
              <span className="text-gray-600 text-xs">•</span>
              <Link href="/cookies" className="text-gray-500 hover:text-yellow-400 text-xs transition-colors duration-200">
                سياسة الكوكيز
              </Link>
            </div>
            <p className="text-gray-600 text-xs">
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
