import { cn } from "@/lib/utils";

interface TimelineItem {
  year: string;
  title: string;
  organization: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline = ({ items }: TimelineProps) => {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-skin-muted -translate-x-1/2" />

      <div className="space-y-8 md:space-y-12">
        {items.map((item, index) => (
          <div
            key={index}
            className={cn(
              "relative pl-10 md:pl-0 md:grid md:grid-cols-2 md:gap-8",
              index % 2 === 0 ? "md:text-right" : ""
            )}
          >
            {/* Dot */}
            <div className="absolute left-4 md:left-1/2 top-0 w-4 h-4 rounded-full bg-skin-button-accent border-4 border-skin-fill -translate-x-1/2 shadow-lg" />

            {/* Content */}
            <div
              className={cn(
                "bg-skin-fill rounded-xl border border-skin-muted/50 shadow-lg p-5 md:p-6 hover:-translate-y-1 transition-all",
                index % 2 === 0 ? "md:col-start-1" : "md:col-start-2"
              )}
            >
              <span className="inline-block px-3 py-1 mb-3 text-xs font-medium rounded-full bg-skin-hue/10 text-skin-hue">
                {item.year}
              </span>
              <h3 className="font-display text-lg font-semibold text-skin-base mb-1">
                {item.title}
              </h3>
              <p className="text-sm font-medium text-skin-hue mb-2">
                {item.organization}
              </p>
              <p className="text-sm text-skin-muted leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Empty space for alternating layout */}
            <div className="hidden md:block" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
