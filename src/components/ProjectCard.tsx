import { useState } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  longDescription: string;
  technologies: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
}

const ProjectCard = ({
  title,
  category,
  description,
  longDescription,
  technologies,
  imageUrl,
  liveUrl,
  githubUrl,
}: ProjectCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Card */}
      <div
        className="overflow-hidden group cursor-pointer bg-skin-fill rounded-xl border border-skin-muted/50 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
        onClick={() => setIsModalOpen(true)}
      >
        {/* Image */}
        <div className="relative h-48 sm:h-56 overflow-hidden bg-skin-button-muted">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-skin-base/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute bottom-4 left-4 right-4 flex gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 rounded-lg bg-skin-fill/90 backdrop-blur-sm text-skin-base hover:bg-skin-button-accent hover:text-skin-inverted transition-colors"
                aria-label="Ver sitio en vivo"
              >
                <ExternalLink size={18} />
              </a>
            )}
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 rounded-lg bg-skin-fill/90 backdrop-blur-sm text-skin-base hover:bg-skin-button-accent hover:text-skin-inverted transition-colors"
                aria-label="Ver código en GitHub"
              >
                <Github size={18} />
              </a>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-5 md:p-6 space-y-3">
          <span className="text-xs font-medium text-skin-hue uppercase tracking-wider">
            {category}
          </span>
          <h3 className="font-display text-lg font-semibold text-skin-base line-clamp-1">
            {title}
          </h3>
          <p className="text-sm text-skin-muted line-clamp-2">
            {description}
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-xs rounded-md bg-skin-button-muted text-skin-base"
              >
                {tech}
              </span>
            ))}
            {technologies.length > 3 && (
              <span className="px-2 py-1 text-xs rounded-md bg-skin-button-muted text-skin-muted">
                +{technologies.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-skin-base/50 backdrop-blur-sm animate-fade-in"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-skin-fill rounded-2xl shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-skin-fill/80 backdrop-blur-sm hover:bg-skin-button-muted transition-colors"
              aria-label="Cerrar modal"
            >
              <X size={20} />
            </button>

            {/* Image */}
            <div className="h-56 sm:h-72 overflow-hidden bg-skin-button-muted">
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <span className="text-sm font-medium text-skin-hue uppercase tracking-wider">
                  {category}
                </span>
                <h2 className="font-display text-2xl font-bold text-skin-base">
                  {title}
                </h2>
              </div>

              <p className="text-skin-muted leading-relaxed">
                {longDescription}
              </p>

              <div className="space-y-3">
                <h4 className="font-display font-semibold text-skin-base">
                  Tecnologías utilizadas
                </h4>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 text-sm rounded-lg bg-skin-button-muted text-skin-base"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-skin-button-accent text-skin-inverted hover:bg-skin-button-accent-hover transition-colors font-medium flex-1 sm:flex-none"
                  >
                    <ExternalLink size={18} className="mr-2" />
                    Ver proyecto
                  </a>
                )}
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-transparent text-skin-base border border-skin-muted hover:bg-skin-button-muted transition-colors font-medium flex-1 sm:flex-none"
                  >
                    <Github size={18} className="mr-2" />
                    Ver código
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectCard;
