import { ChevronLeft, ChevronRight, Award } from "lucide-react";
import { useState } from "react";

const certifications = [
  {
    title: "Introduction to Software Engineering",
    issuer: "Certificate",
    description:
      "Built a strong foundation in software engineering principles and modern development practices.",
  },
  {
    title: "Developing Front-End Apps with React",
    issuer: "Certificate",
    description:
      "Learned modern React-based front-end development patterns for building responsive user interfaces.",
  },
  {
    title: "Introduction to the Internet of Things and Embedded Systems",
    issuer: "Certificate",
    description:
      "Explored connected devices, embedded systems, and the basics of IoT-based problem solving.",
  },
];

export const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);

  const next = () => {
    setActiveIdx((prev) => (prev + 1) % certifications.length);
  };

  const previous = () => {
    setActiveIdx((prev) => (prev - 1 + certifications.length) % certifications.length);
  };

  return (
    <section id="testimonials" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 w-200 h-200 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Certifications
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Credentials that
            <span className="font-serif italic font-normal text-white">
              {" "}
              support my growth.
            </span>
          </h2>
        </div>

        {/* Certifications Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="glass p-8 rounded-3xl md:p-12 glow-border animate-fade-in animation-delay-200">
              <div className="absolute -top-4 left-8 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <Award className="w-6 h-6 text-primary-foreground" />
              </div>

              <div className="pt-4 space-y-4">
                <p className="text-sm uppercase tracking-[0.2em] text-primary">
                  {certifications[activeIdx].issuer}
                </p>
                <h3 className="text-2xl md:text-3xl font-semibold">
                  {certifications[activeIdx].title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {certifications[activeIdx].description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 mt-8">
              <button className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all" onClick={previous}>
                <ChevronLeft />
              </button>

              <div className="flex gap-2">
                {certifications.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveIdx(idx)}
                    className={`w-2 h-2 transition-all rounded-full duration-300 ${idx === activeIdx ? "w-8 bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`}
                  />
                ))}
              </div>

              <button className="p-3 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all" onClick={next}>
                <ChevronRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
