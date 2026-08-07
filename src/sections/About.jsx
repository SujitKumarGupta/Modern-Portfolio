import { Code2, Rocket, Users, Lightbulb, GraduationCap } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building responsive web apps with React, Node.js, Express.js, and MongoDB for real-world use cases.",
  },
  {
    icon: Rocket,
    title: "Problem Solving",
    description:
      "Turning ideas into working solutions through structured thinking, debugging, and hands-on implementation.",
  },
  {
    icon: Users,
    title: "Leadership & Teamwork",
    description: "Collaborating effectively, sharing knowledge, and helping teams move forward with confidence.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "Exploring new technologies, sharpening technical skills, and growing through projects and certifications.",
  },
];

const education = [
  {
    title: "B.Tech in Computer Science",
    institution: "Jain (Deemed-to-be) University",
    details: "2022–2026 • GPA: 8.65",
  },
  {
    title: "Higher Secondary Education",
    institution: "Kalika Higher Secondary School",
    details: "2019–2021 • Percentage: 82.25%",
  },
  {
    title: "Secondary Education",
    institution: "Public Vision High School",
    details: "2006–2019 • Percentage: 91.25%",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight animation-fade-in animation-delay-100 text-secondary-foreground">
              Turning curiosity into
              <span className="font-serif italic font-normal text-white">
                {" "}
                practical products.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I&apos;m Sujit Kumar Gupta, a B.Tech Computer Science student at Jain (Deemed-to-be) University with a strong interest in web and full-stack development. My background combines academic learning with hands-on project work across machine learning, full-stack apps, and web-based tools.
              </p>

              <p>
                I work comfortably with Java, JavaScript, React.js, Node.js, Express.js, Tailwind CSS, MongoDB, SQL, and GitHub. I enjoy building solutions that are practical, user-friendly, and easy to maintain.
              </p>

              <p>
                I&apos;m currently seeking opportunities to contribute to meaningful projects, grow as a developer, and bring fresh ideas to a team that values learning and impact.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="w-5 h-5 text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Education</h3>
              </div>
              <div className="space-y-3">
                {education.map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-border/60 bg-surface/40 px-4 py-3">
                    <p className="font-medium text-foreground">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.institution}</p>
                    <p className="text-sm text-primary">{item.details}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
