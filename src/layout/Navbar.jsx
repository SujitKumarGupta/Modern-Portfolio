import {Button} from '@/components/Button'
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import myLogo from '@/assets/my_logo.png';

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Certifications" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactClick = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`fixed top-0 right-0 transition-all duration-500 ${isScrolled ? "glass-strong py-3" : "bg-transparent py-5"} left-0 z-50`}>
      <nav className="mx-auto px-6 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 font-bold tracking-tight hover:text-primary">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-sm text-primary ring-1 ring-primary/40">
            <img src={myLogo} alt="Sujit Kumar logo" className="h-6 w-6 object-contain" />
          </span>
          {/* <span className="hidden sm:inline text-base text-foreground">Sujit Kumar</span> */}
        </a>
        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          <div className="glass rounded-full px-2 py-1 flex items-center gap-1">
            {navLinks.map((link, index) => (
              <a href={link.href} key={index} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-full hover:bg-surface">{link.label}</a>
            ))}
          </div>
        </div>

        {/* CTA button */}
        <div className="hidden md:block">
          <Button size="sm" onClick={handleContactClick}>Contact Me</Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 text-foreground hover:cursor-pointer" onClick={() => setIsMobileMenuOpen((prev) => !prev)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass-strong animate-fade-in">
          <div className="container mx-auto px-6 py-6 flex flex-col gap-4">
            {navLinks.map((link, index) => (
              <a href={link.href} key={index} className="text-lg text-muted-foreground hover:text-foreground py-2" onClick={() => setIsMobileMenuOpen(false)}>{link.label}</a>
            ))}
            <Button onClick={() => { setIsMobileMenuOpen(false); handleContactClick(); }}>Contact Me</Button>
          </div>
        </div>
      )}
    </header>
  );
};
