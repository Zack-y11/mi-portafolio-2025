import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesSection from "@/components/ServicesSection";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const featuredProjects = [
  {
    title: "Dashboard de Ventas",
    category: "Data",
    description: "Sistema de visualización de datos para análisis de ventas en tiempo real.",
    longDescription: "Dashboard interactivo construido para una empresa local de El Salvador. Permite visualizar métricas de ventas, comparar períodos y generar reportes automáticos.",
    technologies: ["React", "SQL", "Chart.js", "Node.js", "PostgreSQL"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "E-Commerce Artesanal",
    category: "Web",
    description: "Tienda en línea para artesanos salvadoreños con pasarela de pago.",
    longDescription: "Plataforma de comercio electrónico que conecta artesanos locales con compradores internacionales.",
    technologies: ["React", "Tailwind CSS", "Stripe", "Supabase"],
    imageUrl: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Bot de Reportes Financieros",
    category: "Automatización",
    description: "Sistema automatizado para generación y envío de reportes contables.",
    longDescription: "Bot que automatiza la generación de reportes financieros semanales.",
    technologies: ["Python", "Pandas", "Selenium", "SMTP"],
    imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop",
    githubUrl: "#",
  },
  {
    title: "App de Control de Gastos",
    category: "Web",
    description: "Aplicación web progresiva para seguimiento de finanzas personales.",
    longDescription: "PWA que permite registrar ingresos y gastos, categorizar transacciones y visualizar estadísticas.",
    technologies: ["React", "TypeScript", "IndexedDB", "PWA"],
    imageUrl: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop",
    liveUrl: "#",
    githubUrl: "#",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-skin-fill">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        
        {/* Featured Projects Carousel */}
        <section className="py-16 md:py-20 bg-skin-fill">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
              <span className="text-sm font-medium text-skin-hue uppercase tracking-wider">
                Proyectos
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-skin-base">
                Proyectos Destacados
              </h2>
              <p className="text-skin-muted">
                Algunos de mis trabajos más recientes y destacados
              </p>
            </div>
            
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full max-w-6xl mx-auto"
            >
              <CarouselContent>
                {featuredProjects.map((project) => (
                  <CarouselItem key={project.title} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <ProjectCard {...project} />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-12 bg-skin-fill border-skin-muted text-skin-base hover:bg-skin-button-accent hover:text-skin-inverted" />
              <CarouselNext className="-right-12 bg-skin-fill border-skin-muted text-skin-base hover:bg-skin-button-accent hover:text-skin-inverted" />
            </Carousel>

            <div className="text-center mt-12">
              <Link
                to="/portfolio"
                className="inline-flex items-center px-6 py-3 rounded-lg bg-skin-button-accent text-skin-inverted hover:bg-skin-button-accent-hover transition-colors font-medium group"
              >
                Ver todos los proyectos
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-20 md:py-28">
          <div className="container-custom">
            <div className="relative rounded-3xl overflow-hidden bg-skin-button-accent">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
              <div className="relative px-6 py-16 md:px-12 md:py-24 text-center text-skin-inverted">
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  ¿Tienes un proyecto en mente?
                </h2>
                <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto mb-8">
                  Estoy listo para ayudarte a convertir tus ideas en realidad. 
                  Desde aplicaciones web hasta análisis de datos.
                </p>
                <Link to="/contact" className="inline-flex items-center px-8 py-4 rounded-lg bg-skin-inverted text-skin-button-accent font-medium hover:opacity-90 transition-opacity group">
                  Hablemos
                  <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
