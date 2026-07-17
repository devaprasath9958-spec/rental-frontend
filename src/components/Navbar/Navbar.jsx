import React, { useState, useEffect } from "react";
import { 
  Bell, 
  Heart, 
  User, 
  Menu, 
  X, 
  ChevronDown, 
  Globe, 
  DollarSign 
} from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Cars", href: "#cars" },
  { label: "Locations", href: "#locations" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" }
];

const LANGUAGES = ["EN", "ES", "FR", "DE"];
const CURRENCIES = ["USD", "EUR", "GBP", "JPY"];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");
  
  // Dropdown states
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [currDropdownOpen, setCurrDropdownOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("EN");
  const [selectedCurr, setSelectedCurr] = useState("USD");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white text-slate-900 shadow-lg py-4 nav-blur border-b border-slate-100"
          : "bg-transparent text-white py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="flex items-center gap-2 group">
              <span className="font-extrabold text-2xl tracking-wider bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent group-hover:from-orange-600 group-hover:to-amber-500 transition-all duration-500">
                VELOCE
              </span>
              <span className={`text-[10px] tracking-[0.2em] font-semibold border px-1.5 py-0.5 rounded transition-colors duration-300 ${
                isScrolled ? "border-slate-800 text-slate-800" : "border-white/40 text-white/80"
              }`}>
                LUXE
              </span>
            </a>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActiveLink(link.label)}
                className={`relative text-sm font-medium tracking-wide transition-colors duration-300 hover:text-amber-500 ${
                  activeLink === link.label
                    ? "text-amber-500"
                    : isScrolled
                    ? "text-slate-700"
                    : "text-white/90"
                }`}
              >
                {link.label}
                {/* Micro-animation underline */}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 bg-amber-500 transition-all duration-300 ${
                    activeLink === link.label ? "w-full" : "w-0 hover:w-full"
                  }`}
                />
              </a>
            ))}
          </div>

          {/* Right Side Options (Desktop) */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => {
                  setLangDropdownOpen(!langDropdownOpen);
                  setCurrDropdownOpen(false);
                }}
                className={`flex items-center gap-1.5 text-xs font-semibold tracking-wider hover:text-amber-500 transition-colors duration-300 ${
                  isScrolled ? "text-slate-700" : "text-white/80"
                }`}
              >
                <Globe className="w-4 h-4" />
                <span>{selectedLang}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${langDropdownOpen ? "rotate-180" : ""}`} />
              </button>
              
              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-28 bg-white text-slate-800 rounded-lg shadow-xl py-1 border border-slate-100 animate-fadeIn z-50">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setSelectedLang(lang);
                        setLangDropdownOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-xs font-medium hover:bg-amber-50 hover:text-amber-600 transition-colors ${
                        selectedLang === lang ? "bg-amber-50 text-amber-600 font-semibold" : ""
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Currency Selector */}
            <div className="relative">
              <button
                onClick={() => {
                  setCurrDropdownOpen(!currDropdownOpen);
                  setLangDropdownOpen(false);
                }}
                className={`flex items-center gap-1 text-xs font-semibold tracking-wider hover:text-amber-500 transition-colors duration-300 ${
                  isScrolled ? "text-slate-700" : "text-white/80"
                }`}
              >
                <DollarSign className="w-4 h-4" />
                <span>{selectedCurr}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${currDropdownOpen ? "rotate-180" : ""}`} />
              </button>
              
              {currDropdownOpen && (
                <div className="absolute right-0 mt-2 w-28 bg-white text-slate-800 rounded-lg shadow-xl py-1 border border-slate-100 animate-fadeIn z-50">
                  {CURRENCIES.map((curr) => (
                    <button
                      key={curr}
                      onClick={() => {
                        setSelectedCurr(curr);
                        setCurrDropdownOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-xs font-medium hover:bg-amber-50 hover:text-amber-600 transition-colors ${
                        selectedCurr === curr ? "bg-amber-50 text-amber-600 font-semibold" : ""
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notification Icon */}
            <button className={`relative p-2 rounded-full hover:bg-amber-50 hover:text-amber-600 transition-all duration-300 ${
              isScrolled ? "text-slate-700 hover:text-amber-600" : "text-white/80 hover:bg-white/10"
            }`}>
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-500 rounded-full ring-2 ring-transparent"></span>
            </button>

            {/* Wishlist Icon */}
            <button className={`p-2 rounded-full hover:bg-amber-50 hover:text-amber-600 transition-all duration-300 ${
              isScrolled ? "text-slate-700 hover:text-amber-600" : "text-white/80 hover:bg-white/10"
            }`}>
              <Heart className="w-5 h-5" />
            </button>

            {/* Profile/User Icon */}
            <button className={`flex items-center gap-2 p-1.5 pl-3 pr-3 rounded-full border transition-all duration-300 ${
              isScrolled 
                ? "border-slate-300 text-slate-700 hover:border-amber-500 hover:bg-amber-50 hover:text-amber-600" 
                : "border-white/30 text-white/90 hover:border-white hover:bg-white/10"
            }`}>
              <User className="w-4 h-4" />
              <span className="text-xs font-semibold">Sign In</span>
            </button>
          </div>

          {/* Hamburger Menu Toggle (Mobile) */}
          <div className="md:hidden flex items-center gap-4">
            {/* Notification Badge on Mobile */}
            <button className={`relative p-1.5 rounded-full ${isScrolled ? "text-slate-800" : "text-white"}`}>
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-amber-500 rounded-full border-2 border-slate-900"></span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors focus:outline-none ${
                isScrolled ? "text-slate-800 hover:bg-slate-100" : "text-white hover:bg-white/10"
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed inset-y-0 right-0 z-40 w-full max-w-sm bg-slate-950 text-white shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full justify-between p-6 pt-24 bg-gradient-to-b from-slate-900 to-slate-950">
          <div className="space-y-6">
            {/* Navigation links */}
            <div className="flex flex-col space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Navigation</span>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => {
                    setActiveLink(link.label);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-lg font-medium transition-colors hover:text-amber-500 ${
                    activeLink === link.label ? "text-amber-500" : "text-slate-300"
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <hr className="border-slate-800" />

            {/* Quick Actions (Wishlist & Profile) */}
            <div className="flex flex-col space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Account & Lists</span>
              <a 
                href="#wishlist" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 text-slate-300 hover:text-amber-500 transition-colors"
              >
                <Heart className="w-5 h-5 text-amber-500" />
                <span>My Wishlist</span>
              </a>
              <a 
                href="#signin" 
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 text-slate-300 hover:text-amber-500 transition-colors"
              >
                <User className="w-5 h-5 text-amber-500" />
                <span>Sign In / Register</span>
              </a>
            </div>

            <hr className="border-slate-800" />

            {/* Settings (Lang & Currency) */}
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500">Preferences</span>
              <div className="grid grid-cols-2 gap-4">
                {/* Language selection mobile */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-500 font-semibold">Language</label>
                  <div className="relative">
                    <select
                      value={selectedLang}
                      onChange={(e) => setSelectedLang(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs font-semibold text-slate-200 focus:outline-none focus:border-amber-500 appearance-none"
                    >
                      {LANGUAGES.map(lang => (
                        <option key={lang} value={lang}>{lang}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                {/* Currency selection mobile */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-500 font-semibold">Currency</label>
                  <div className="relative">
                    <select
                      value={selectedCurr}
                      onChange={(e) => setSelectedCurr(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs font-semibold text-slate-200 focus:outline-none focus:border-amber-500 appearance-none"
                    >
                      {CURRENCIES.map(curr => (
                        <option key={curr} value={curr}>{curr}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center text-xs text-slate-600 mt-8">
            &copy; {new Date().getFullYear()} VELOCE LUXE. All rights reserved.
          </div>
        </div>
      </div>

      {/* Overlay backdrop for mobile menu */}
      {isMobileMenuOpen && (
        <div
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
        />
      )}
    </nav>
  );
}