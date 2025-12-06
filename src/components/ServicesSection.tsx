import { Code, Database, BarChart3, Zap, Globe, Cpu } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Desarrollo Web",
    description: "Aplicaciones modernas con React, HTML5, CSS3 y JavaScript. Interfaces responsivas y experiencias de usuario excepcionales.",
  },
  {
    icon: Database,
    title: "Bases de Datos",
    description: "Diseño y gestión de bases de datos SQL. Optimización de consultas y arquitectura de datos eficiente.",
  },
  {
    icon: BarChart3,
    title: "Análisis de Datos",
    description: "Transformo datos en insights accionables. Visualizaciones y dashboards para toma de decisiones.",
  },
  {
    icon: Zap,
    title: "Automatización",
    description: "Scripts y herramientas que automatizan tareas repetitivas. Mayor productividad, menos errores manuales.",
  },
  {
    icon: Globe,
    title: "APIs & Integraciones",
    description: "Conexión con servicios externos y creación de APIs RESTful. Ecosistemas digitales conectados.",
  },
  {
    icon: Cpu,
    title: "IA & Machine Learning",
    description: "Explorando el futuro: modelos predictivos y soluciones inteligentes aplicadas a problemas reales.",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-20 md:py-28 bg-skin-button-muted/30">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-sm font-medium text-skin-hue uppercase tracking-wider">
            Servicios
          </span>
          <h2 className="section-title text-skin-base">
            Lo que puedo hacer por ti
          </h2>
          <p className="section-subtitle mx-auto text-skin-muted">
            Combinando desarrollo web, análisis de datos y automatización 
            para crear soluciones completas.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="bg-skin-fill rounded-xl border border-skin-muted/50 shadow-lg p-6 md:p-8 group cursor-pointer hover:-translate-y-1 transition-all"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-skin-hue/10 flex items-center justify-center mb-5 group-hover:bg-skin-button-accent group-hover:text-skin-inverted transition-colors duration-300">
                <service.icon size={24} className="text-skin-hue group-hover:text-skin-inverted transition-colors" />
              </div>
              <h3 className="font-display text-lg font-semibold text-skin-base mb-3">
                {service.title}
              </h3>
              <p className="text-skin-muted text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
