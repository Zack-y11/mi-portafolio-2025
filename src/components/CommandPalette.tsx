import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Home, 
  Briefcase, 
  User, 
  Mail, 
  Moon, 
  Sun, 
  Github, 
  Linkedin,
  Download,
  Search,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { downloadCV } from "@/lib/cv-utils";
import { toast } from "@/hooks/use-toast";

interface Command {
  id: string;
  label: string;
  icon: React.ElementType;
  action: () => void;
  category: string;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

const CommandPalette = ({ isOpen, onClose }: CommandPaletteProps) => {
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    const isDark = document.documentElement.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  };

  const commands: Command[] = [
    // Navigation
    {
      id: "nav-home",
      label: "Ir a Inicio",
      icon: Home,
      action: () => {
        navigate("/");
        onClose();
      },
      category: "Navegación",
    },
    {
      id: "nav-portfolio",
      label: "Ver Portafolio",
      icon: Briefcase,
      action: () => {
        navigate("/portfolio");
        onClose();
      },
      category: "Navegación",
    },
    {
      id: "nav-about",
      label: "Sobre Mí",
      icon: User,
      action: () => {
        navigate("/about");
        onClose();
      },
      category: "Navegación",
    },
    {
      id: "nav-contact",
      label: "Contacto",
      icon: Mail,
      action: () => {
        navigate("/contact");
        onClose();
      },
      category: "Navegación",
    },
    // Theme
    {
      id: "toggle-theme",
      label: "Cambiar tema claro/oscuro",
      icon: document.documentElement.classList.contains("dark") ? Sun : Moon,
      action: () => {
        toggleTheme();
        onClose();
      },
      category: "Tema",
    },
    // Social
    {
      id: "social-github",
      label: "Abrir GitHub",
      icon: Github,
      action: () => {
        window.open("https://github.com/Zack-y11", "_blank");
        onClose();
      },
      category: "Social",
    },
    {
      id: "social-linkedin",
      label: "Abrir LinkedIn",
      icon: Linkedin,
      action: () => {
        window.open("https://linkedin.com", "_blank");
        onClose();
      },
      category: "Social",
    },
    // Actions
    {
      id: "download-cv",
      label: "Descargar CV",
      icon: Download,
      action: () => {
        try {
          downloadCV();
          toast({
            title: "¡CV descargado!",
            description: "El archivo se ha descargado correctamente.",
          });
        } catch (error) {
          toast({
            title: "Error",
            description: "No se pudo descargar el CV. Por favor intenta de nuevo.",
            variant: "destructive",
          });
        }
        onClose();
      },
      category: "Acciones",
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase())
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev < filteredCommands.length - 1 ? prev + 1 : prev
          );
          break;
        case "ArrowUp":
          e.preventDefault();
          setSelectedIndex((prev) => (prev > 0 ? prev - 1 : prev));
          break;
        case "Enter":
          e.preventDefault();
          if (filteredCommands[selectedIndex]) {
            filteredCommands[selectedIndex].action();
          }
          break;
        case "Escape":
          e.preventDefault();
          onClose();
          break;
      }
    },
    [isOpen, selectedIndex, filteredCommands, onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isOpen) {
      setSearch("");
      setSelectedIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  if (!isOpen) return null;

  // Group commands by category
  const groupedCommands = filteredCommands.reduce((acc, cmd) => {
    if (!acc[cmd.category]) {
      acc[cmd.category] = [];
    }
    acc[cmd.category].push(cmd);
    return acc;
  }, {} as Record<string, Command[]>);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[20vh] bg-skin-base/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl mx-4 bg-skin-fill rounded-2xl shadow-2xl border border-skin-muted/50 overflow-hidden animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-skin-muted/30">
          <Search className="text-skin-muted" size={20} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar comandos..."
            className="flex-1 bg-transparent text-skin-base placeholder:text-skin-muted outline-none text-sm"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-skin-button-muted transition-colors"
          >
            <X className="text-skin-muted" size={18} />
          </button>
        </div>

        {/* Commands List */}
        <div className="max-h-[60vh] overflow-y-auto">
          {Object.keys(groupedCommands).length === 0 ? (
            <div className="px-4 py-8 text-center text-skin-muted text-sm">
              No se encontraron comandos
            </div>
          ) : (
            Object.entries(groupedCommands).map(([category, cmds]) => (
              <div key={category} className="py-2">
                <div className="px-4 py-2 text-xs font-medium text-skin-muted uppercase tracking-wider">
                  {category}
                </div>
                {cmds.map((cmd, idx) => {
                  const globalIndex = filteredCommands.findIndex(
                    (c) => c.id === cmd.id
                  );
                  const isSelected = globalIndex === selectedIndex;
                  
                  return (
                    <button
                      key={cmd.id}
                      onClick={cmd.action}
                      onMouseEnter={() => setSelectedIndex(globalIndex)}
                      className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 text-left transition-colors",
                        isSelected
                          ? "bg-skin-button-accent text-skin-inverted"
                          : "text-skin-base hover:bg-skin-button-muted"
                      )}
                    >
                      <cmd.icon
                        size={18}
                        className={isSelected ? "text-skin-inverted" : "text-skin-hue"}
                      />
                      <span className="text-sm font-medium">{cmd.label}</span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-skin-muted/30 flex items-center justify-between text-xs text-skin-muted">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <kbd className="px-2 py-1 rounded bg-skin-button-muted text-skin-base font-mono">↑</kbd>
              <kbd className="px-2 py-1 rounded bg-skin-button-muted text-skin-base font-mono">↓</kbd>
              navegar
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-2 py-1 rounded bg-skin-button-muted text-skin-base font-mono">↵</kbd>
              seleccionar
            </span>
          </div>
          <span className="flex items-center gap-1">
            <kbd className="px-2 py-1 rounded bg-skin-button-muted text-skin-base font-mono">esc</kbd>
            cerrar
          </span>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
