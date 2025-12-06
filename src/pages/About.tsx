import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Timeline from "@/components/Timeline";
import SkillBar from "@/components/SkillBar";
import { Mountain, Code2, Heart, Download } from "lucide-react";
import { downloadCV } from "@/lib/cv-utils";
import { toast } from "@/hooks/use-toast";

const timelineItems = [
  {
    year: "2024",
    title: "Aprendiendo IA & Machine Learning",
    organization: "Autodidacta",
    description: "Explorando modelos de machine learning, redes neuronales y aplicaciones prácticas de IA para resolver problemas reales.",
  },
  {
    year: "2023",
    title: "Desarrollador Web Freelance",
    organization: "Proyectos Independientes",
    description: "Creación de sitios web y aplicaciones para pequeños negocios locales en El Salvador. Especializado en soluciones e-commerce.",
  },
  {
    year: "2022",
    title: "Ingeniería en Sistemas",
    organization: "Universidad de El Salvador",
    description: "Inicio de carrera universitaria. Fundamentos de programación, bases de datos, estructuras de datos y desarrollo de software.",
  },
  {
    year: "2021",
    title: "Primeros pasos en código",
    organization: "Cursos Online",
    description: "Aprendizaje autodidacta de HTML, CSS y JavaScript. Primeros proyectos personales y descubrimiento de la pasión por el desarrollo.",
  },
];

const technicalSkills = [
  { name: "HTML & CSS", level: 90 },
  { name: "JavaScript / TypeScript", level: 85 },
  { name: "React", level: 80 },
  { name: "SQL / Bases de Datos", level: 85 },
  { name: "Python", level: 70 },
  { name: "Tailwind CSS", level: 90 },
];

const softSkills = [
  { name: "Resolución de Problemas", level: 90 },
  { name: "Trabajo en Equipo", level: 85 },
  { name: "Comunicación", level: 80 },
  { name: "Aprendizaje Continuo", level: 95 },
];

const About = () => {
  const handleDownloadCV = () => {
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
  };

  return (
    <div className="min-h-screen bg-skin-fill">
      <Navbar />
      <main className="pt-24 md:pt-32 pb-20">
        <div className="container-custom">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20 space-y-4">
            <span className="text-sm font-medium text-skin-hue uppercase tracking-wider">
              Sobre Mí
            </span>
            <h1 className="section-title text-skin-base">
              Código, datos y senderos
            </h1>
            <p className="section-subtitle mx-auto text-skin-muted">
              Conoce más sobre mi trayectoria, habilidades y lo que me apasiona 
              dentro y fuera del mundo tech.
            </p>
            <button
              onClick={handleDownloadCV}
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-skin-button-accent text-skin-inverted hover:bg-skin-button-accent-hover transition-colors font-medium gap-2 mt-4"
            >
              <Download size={18} />
              Descargar CV
            </button>
          </div>

          {/* Bio Section */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-20 md:mb-28">
            <div className="space-y-6 animate-fade-up">
              <h2 className="font-display text-2xl font-bold text-skin-base">
                Hola, soy Isaac Medrano
              </h2>
              <div className="space-y-4 text-skin-muted leading-relaxed">
                <p>
                  Soy estudiante de Ingeniería en Sistemas en la Universidad de Oriente, El Salvador, 
                  especializado en desarrollo Full Stack con énfasis en Backend. 
                  Me encanta crear soluciones digitales robustas y escalables.
                </p>
                <p>
                  Trabajo principalmente con TypeScript y JavaScript, desarrollando 
                  desde APIs RESTful hasta aplicaciones completas. Mi experiencia incluye 
                  trabajo con Node.js, Express, React, y tecnologías modernas como Docker y bases de datos SQL/NoSQL.
                </p>
                <p>
                  Como intern en la Universidad de Oriente, guío a estudiantes en el desarrollo 
                  de APIs y mejores prácticas de backend. También he trabajado remotamente en proyectos 
                  que integran LLM y optimización de arquitecturas para mejorar el rendimiento.
                </p>
              </div>

              {/* Fun facts */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="bg-skin-fill rounded-xl border border-skin-muted/50 shadow-lg p-4 text-center hover:-translate-y-1 transition-all">
                  <Code2 className="w-6 h-6 mx-auto mb-2 text-skin-hue" />
                  <p className="text-xs text-skin-muted">Código diario</p>
                </div>
                <div className="bg-skin-fill rounded-xl border border-skin-muted/50 shadow-lg p-4 text-center hover:-translate-y-1 transition-all">
                  <Mountain className="w-6 h-6 mx-auto mb-2 text-skin-hue" />
                  <p className="text-xs text-skin-muted">Trail runner</p>
                </div>
                <div className="bg-skin-fill rounded-xl border border-skin-muted/50 shadow-lg p-4 text-center hover:-translate-y-1 transition-all">
                  <Heart className="w-6 h-6 mx-auto mb-2 text-skin-hue" />
                  <p className="text-xs text-skin-muted">El Salvador</p>
                </div>
              </div>
            </div>

            {/* Image placeholder */}
            <div className="relative animate-fade-up animation-delay-200">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-skin-button-muted">
                <img
                  src="/profile_temp.png"
                  alt="Foto de perfil"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-2xl border-2 border-skin-hue -z-10" />
            </div>
          </div>

          {/* Skills Section */}
          <section className="mb-20 md:mb-28">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-skin-base text-center mb-12">
              Habilidades
            </h2>
            <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
              {/* Technical Skills */}
              <div className="space-y-6">
                <h3 className="font-display text-lg font-semibold text-skin-base flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-skin-hue/10 flex items-center justify-center">
                    <Code2 size={18} className="text-skin-hue" />
                  </span>
                  Habilidades Técnicas
                </h3>
                <div className="space-y-5">
                  {technicalSkills.map((skill, index) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={index * 100}
                    />
                  ))}
                </div>
              </div>

              {/* Soft Skills */}
              <div className="space-y-6">
                <h3 className="font-display text-lg font-semibold text-skin-base flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-skin-hue/10 flex items-center justify-center">
                    <Heart size={18} className="text-skin-hue" />
                  </span>
                  Habilidades Blandas
                </h3>
                <div className="space-y-5">
                  {softSkills.map((skill, index) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={index * 100 + 400}
                    />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Timeline Section */}
          <section>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-skin-base text-center mb-12">
              Mi Trayectoria
            </h2>
            <Timeline items={timelineItems} />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default About;
