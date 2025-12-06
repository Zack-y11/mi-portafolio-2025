import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { cn } from "@/lib/utils";

const categories = ["Todos", "Web", "Data", "Automatización"];

const projects = [
  {
    title: "Dashboard de Ventas",
    category: "Data",
    description: "Sistema de visualización de datos para análisis de ventas en tiempo real.",
    longDescription: "Dashboard interactivo construido para una empresa local de El Salvador. Permite visualizar métricas de ventas, comparar períodos y generar reportes automáticos. Integra datos de múltiples fuentes y actualiza en tiempo real.",
    technologies: ["React", "SQL", "Chart.js", "Node.js", "PostgreSQL"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "E-Commerce Artesanal",
    category: "Web",
    description: "Tienda en línea para artesanos salvadoreños con pasarela de pago.",
    longDescription: "Plataforma de comercio electrónico que conecta artesanos locales con compradores internacionales. Incluye catálogo de productos, carrito de compras, checkout con múltiples métodos de pago y panel de administración.",
    technologies: ["React", "Tailwind CSS", "Stripe", "Supabase"],
    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Bot de Reportes Financieros",
    category: "Automatización",
    description: "Sistema automatizado para generación y envío de reportes contables.",
    longDescription: "Bot que automatiza la generación de reportes financieros semanales. Extrae datos de sistemas contables, procesa la información, genera PDFs formateados y los envía automáticamente a los stakeholders vía email.",
    technologies: ["Python", "Pandas", "Selenium", "SMTP"],
    imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
    githubUrl: "#",
  },
  {
    title: "App de Control de Gastos",
    category: "Web",
    description: "Aplicación web progresiva para seguimiento de finanzas personales.",
    longDescription: "PWA que permite registrar ingresos y gastos, categorizar transacciones, visualizar estadísticas mensuales y establecer presupuestos. Funciona offline y sincroniza cuando hay conexión.",
    technologies: ["React", "TypeScript", "IndexedDB", "PWA"],
    imageUrl: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Análisis de Carreras Trail",
    category: "Data",
    description: "Herramienta de análisis de rendimiento para corredores de montaña.",
    longDescription: "Proyecto personal que analiza datos de entrenamientos y competencias de trail running. Calcula métricas como desnivel acumulado, ritmo por zona, predicción de tiempos y comparativas con otras carreras.",
    technologies: ["Python", "Jupyter", "Matplotlib", "Strava API"],
    imageUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=400&fit=crop",
    githubUrl: "#",
  },
  {
    title: "Sistema de Inventario",
    category: "Automatización",
    description: "Gestión de inventario con alertas automáticas de reabastecimiento.",
    longDescription: "Sistema que monitorea niveles de inventario, predice necesidades de reabastecimiento usando análisis histórico, y envía alertas automáticas cuando los productos alcanzan el punto de reorden.",
    technologies: ["JavaScript", "Node.js", "MySQL", "Cron Jobs"],
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&h=400&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
  },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filteredProjects = projects.filter(
    (project) => activeCategory === "Todos" || project.category === activeCategory
  );

  return (
    <div className="min-h-screen bg-skin-fill">
      <Navbar />
      <main className="pt-24 md:pt-32 pb-20">
        <div className="container-custom">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-4">
            <span className="text-sm font-medium text-skin-hue uppercase tracking-wider">
              Portafolio
            </span>
            <h1 className="section-title text-skin-base">
              Proyectos destacados
            </h1>
            <p className="section-subtitle mx-auto text-skin-muted">
              Una selección de trabajos que demuestran mis habilidades en desarrollo web, 
              análisis de datos y automatización.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200",
                  activeCategory === category
                    ? "bg-skin-button-accent text-skin-inverted shadow-lg"
                    : "bg-skin-button-muted text-skin-base hover:bg-skin-hue/10 hover:text-skin-hue"
                )}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project, index) => (
              <div key={project.title} className="animate-fade-up" style={{ animationDelay: `${index * 100}ms` }}>
                <ProjectCard {...project} />
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16">
              <p className="text-skin-muted">No hay proyectos en esta categoría aún.</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;
