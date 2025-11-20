'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      localStorage.theme = 'light';
      // persist for server renders
      document.cookie = 'theme=light; path=/; max-age=31536000; SameSite=Lax';
      setIsDark(false);
    } else {
      html.classList.add('dark');
      localStorage.theme = 'dark';
      // persist for server renders
      document.cookie = 'theme=dark; path=/; max-age=31536000; SameSite=Lax';
      setIsDark(true);
    }
  };

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'border-b border-border/50 bg-background/80 backdrop-blur-xl shadow-xl shadow-primary/5'
          : 'bg-background'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <span className="text-primary font-bold">Manoj N</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/90 transition-all duration-300 hover:text-primary relative group perspective"
              style={{
                animation: isScrolled ? `slideInDown 0.5s ease-out ${idx * 50}ms forwards` : 'none',
              }}
            >
              <span className="relative inline-block">
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary group-hover:w-full transition-all duration-500 rounded-full"></span>
              </span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleDarkMode}
            className="text-foreground hover:bg-primary/20 hover:text-primary transition-all duration-300 transform hover:rotate-180 hover:scale-110 relative group"
          >
            <span className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur"></span>
            {isDark ? (
              <svg className="w-4 h-4 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 2v4m0 12v4M4.22 4.22l2.83 2.83m6.94 6.94l2.83 2.83M2 12h4m12 0h4M4.22 19.78l2.83-2.83m6.94-6.94l2.83-2.83" />
              </svg>
            ) : (
              <svg className="w-4 h-4 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </Button>

          <a
            href="/CV_1.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-teal-400 to-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Resume
          </a>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden hover:bg-primary/20 hover:text-primary transition-all duration-300 transform hover:scale-110 relative group"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur"></span>
            {isOpen ? (
              <svg className="w-5 h-5 animate-rotate-in relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5 animate-fade-in-up relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </Button>
        </div>
      </div>

      {isOpen && (
        <nav className="md:hidden border-t border-border/50 py-4 flex flex-col gap-2 animate-slide-in-down bg-gradient-to-b from-transparent to-primary/5">
          {navItems.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-3 text-sm font-medium text-foreground transition-all duration-300 hover:text-primary rounded-lg transform hover:translate-x-1 animate-fade-in-left hover:bg-primary/10 relative group"
              onClick={() => setIsOpen(false)}
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <span className="relative">
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-accent group-hover:w-full transition-all duration-500 rounded-full"></span>
              </span>
            </a>
          ))}
          <Button
            className="w-full mt-2 gap-2 hover-lift transition-all duration-300 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 border-0"
            onClick={() => {
              window.open('/CV_1.pdf', '_blank');
              setIsOpen(false);
            }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Resume
          </Button>
        </nav>
      )}
    </header>
  );
};

export default Header;
