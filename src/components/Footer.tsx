import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, MapPin, Command } from "lucide-react";
import { useCommandPalette } from "@/hooks/use-command-palette";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { open } = useCommandPalette();

  return (
    <footer className="bg-skin-button-accent text-skin-inverted">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-display text-xl font-bold">
              <span className="w-8 h-8 rounded-lg bg-skin-inverted/20 flex items-center justify-center text-skin-inverted text-sm">
                IM
              </span>
              Isaac Medrano
            </div>
            <p className="text-skin-inverted/70 text-sm leading-relaxed">
              Full Stack Developer | Backend en El Salvador. 
              Construyendo soluciones digitales con impacto real.
            </p>
            <div className="flex items-center gap-2 text-sm text-skin-inverted/60">
              <MapPin size={16} />
              <span>San Miguel, El Salvador</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold">Enlaces</h4>
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-skin-inverted/70 hover:text-skin-inverted transition-colors">
                Inicio
              </Link>
              <Link to="/portfolio" className="text-sm text-skin-inverted/70 hover:text-skin-inverted transition-colors">
                Portafolio
              </Link>
              <Link to="/about" className="text-sm text-skin-inverted/70 hover:text-skin-inverted transition-colors">
                Sobre Mí
              </Link>
              <Link to="/contact" className="text-sm text-skin-inverted/70 hover:text-skin-inverted transition-colors">
                Contacto
              </Link>
            </nav>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="font-display font-semibold">Conecta</h4>
            <div className="flex gap-3">
              <a
                href="https://github.com/Zack-y11"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-skin-inverted/10 flex items-center justify-center hover:bg-skin-inverted hover:text-skin-button-accent transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="www.linkedin.com/in/isaac-medrano-romero-4865b3274"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-skin-inverted/10 flex items-center justify-center hover:bg-skin-inverted hover:text-skin-button-accent transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:dev.zacknmr28@gmail.com"
                className="w-10 h-10 rounded-lg bg-skin-inverted/10 flex items-center justify-center hover:bg-skin-inverted hover:text-skin-button-accent transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
              <button
                onClick={open}
                className="w-10 h-10 rounded-lg bg-skin-inverted/10 flex items-center justify-center hover:bg-skin-inverted hover:text-skin-button-accent transition-colors"
                aria-label="Abrir comandos"
                title="Presiona Ctrl+K"
              >
                <Command size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-skin-inverted/10 text-center text-sm text-skin-inverted/50">
          <p>© {currentYear} Isaac Medrano. Desarrollado con pasión en El Salvador.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
