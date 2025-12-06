import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Command } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeSwitch from "./ThemeSwitch";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/portfolio", label: "Portafolio" },
  { href: "/about", label: "Sobre Mí" },
  { href: "/contact", label: "Contacto" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-skin-fill/80 backdrop-blur-lg border-b border-skin-muted/30">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link 
            to="/" 
            className="flex items-center gap-2 font-display text-xl font-bold text-skin-base"
          >
            <span className="w-8 h-8 rounded-lg bg-skin-button-accent flex items-center justify-center text-skin-inverted text-sm">
              IM
            </span>
            <span className="hidden sm:inline">Isaac Medrano</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "font-medium text-sm text-skin-muted hover:text-skin-base transition-colors",
                  location.pathname === link.href && "text-skin-base font-semibold"
                )}
              >
                {link.label}
              </Link>
            ))}
            <ThemeSwitch />
            <Link to="/contact" className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-skin-button-accent text-skin-inverted hover:bg-skin-button-accent-hover transition-colors text-sm font-medium">
              Hablemos
            </Link>
            <div 
              className="group relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-skin-fill border border-skin-muted/30 text-skin-muted hover:border-skin-hue/50 hover:text-skin-base transition-colors cursor-help"
              title="Presiona Ctrl+K (o Cmd+K en Mac) para abrir el menú de comandos rápidos"
            >
              <Command size={14} />
              <span className="text-xs font-medium">Ctrl+K</span>
              <div className="absolute top-full mt-2 right-0 w-48 p-2 rounded-lg bg-skin-fill border border-skin-muted/50 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 pointer-events-none">
                <p className="text-xs text-skin-muted leading-relaxed">
                  Abre el menú de comandos rápidos
                </p>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-skin-base hover:bg-skin-button-muted rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-300 ease-in-out",
            isOpen ? "max-h-96 pb-4" : "max-h-0"
          )}
        >
          <div className="flex flex-col gap-2 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  location.pathname === link.href
                    ? "bg-skin-button-accent text-skin-inverted"
                    : "text-skin-muted hover:bg-skin-button-muted hover:text-skin-base"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-4 py-2">
              <ThemeSwitch />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
