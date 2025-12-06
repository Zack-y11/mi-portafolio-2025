import { Link } from "react-router-dom";
import { ArrowRight, Code2, Database, TrendingUp } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center pt-20 pb-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-skin-hue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-skin-hue/5 rounded-full blur-3xl" />
      </div>

      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-skin-hue/10 text-skin-hue text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-skin-hue animate-pulse" />
              Disponible para proyectos
            </div>

            {/* Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-skin-base leading-tight">
                Hola, soy{" "}
                <span className="text-skin-hue">Isaac Medrano</span>
              </h1>
              <p className="text-xl sm:text-2xl text-skin-muted font-medium">
                Full Stack Developer | Backend
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-skin-muted leading-relaxed max-w-lg">
              Estudiante de Ingeniería en Sistemas en El Salvador. 
              Trabajo principalmente con TypeScript y JavaScript para desarrollo full-stack, 
              y disfruto trabajar con diversas tecnologías.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link to="/portfolio" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-skin-button-accent text-skin-inverted hover:bg-skin-button-accent-hover transition-colors font-medium group">
                Ver proyectos
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/contact" className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-transparent text-skin-base border border-skin-muted hover:bg-skin-button-muted transition-colors font-medium">
                Contáctame
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="flex gap-8 pt-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-skin-base">10+</p>
                <p className="text-sm text-skin-muted">Proyectos</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-skin-base">2+</p>
                <p className="text-sm text-skin-muted">Años exp.</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-skin-base">50km</p>
                <p className="text-sm text-skin-muted">Trail runner</p>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative animate-fade-up animation-delay-200">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Main card */}
              <div className="absolute inset-0 rounded-3xl bg-skin-button-accent p-8 flex flex-col justify-center items-center text-skin-inverted shadow-lg">
                <div className="space-y-6 text-center">
                  <div className="w-20 h-20 mx-auto rounded-2xl bg-skin-inverted/20 flex items-center justify-center animate-float">
                    <Code2 size={40} />
                  </div>
                  <div>
                    <p className="text-lg font-medium opacity-80">Tech Stack</p>
                    <p className="text-2xl font-bold mt-1">Full Stack + Data</p>
                  </div>
                </div>
              </div>

              {/* Floating cards */}
              <div className="absolute -top-4 -left-4 p-4 rounded-xl bg-skin-fill shadow-lg border border-skin-muted/50 animate-float" style={{ animationDelay: '0.5s' }}>
                <Database className="text-skin-hue" size={24} />
              </div>
              <div className="absolute -bottom-4 -right-4 p-4 rounded-xl bg-skin-fill shadow-lg border border-skin-muted/50 animate-float" style={{ animationDelay: '1s' }}>
                <TrendingUp className="text-skin-hue" size={24} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
