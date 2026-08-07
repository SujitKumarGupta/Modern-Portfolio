import { Button } from "@/components/Button.jsx";
import {
  ArrowRight,
  ChevronDown,
  Github,
  Linkedin,
  Twitter,
  Download,
  Upload,
  RotateCcw,
} from "lucide-react";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { useEffect, useRef, useState } from "react";

const skills = [
  "React",
  "JavaScript",
  "Node.js",
  "MySQL",
  "MongoDB",
  "Vercel",
  "Tailwind CSS",
  "Git",
  "GitHub Actions",
  "Java Programming",
  "Express.js",
  "HTML",
  "CSS",
];

const floatingDots = [
  { left: "10%", top: "14%", duration: 18, delay: 0.2 },
  { left: "22%", top: "28%", duration: 21, delay: 0.9 },
  { left: "36%", top: "18%", duration: 17, delay: 1.6 },
  { left: "54%", top: "24%", duration: 24, delay: 2.3 },
  { left: "70%", top: "16%", duration: 19, delay: 0.7 },
  { left: "84%", top: "26%", duration: 22, delay: 1.2 },
  { left: "16%", top: "72%", duration: 20, delay: 1.8 },
  { left: "32%", top: "84%", duration: 18, delay: 2.7 },
  { left: "64%", top: "78%", duration: 23, delay: 0.4 },
  { left: "82%", top: "70%", duration: 21, delay: 1.5 },
];

const DEFAULT_RESUME_URL = "/Updated_Resume.pdf";
const RESUME_STORAGE_KEY = "portfolio-resume-url";

export const Hero = () => {
  const resumeInputRef = useRef(null);
  const [resumeUrl, setResumeUrl] = useState(DEFAULT_RESUME_URL);
  const [resumeName, setResumeName] = useState("Updated_Resume.pdf");

  useEffect(() => {
    try {
      const storedResume = window.localStorage.getItem(RESUME_STORAGE_KEY);

      if (storedResume) {
        setResumeUrl(storedResume);
        setResumeName("Custom uploaded resume");
      }
    } catch (error) {
      console.log("Unable to load saved resume:", error);
    }
  }, []);

  const handleResumeOpen = () => {
    window.open(resumeUrl, "_blank", "noopener,noreferrer");
  };

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    if (file.type !== "application/pdf") {
      alert("Please upload a PDF resume.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const fileUrl = reader.result;

      if (typeof fileUrl === "string") {
        try {
          window.localStorage.setItem(RESUME_STORAGE_KEY, fileUrl);
          setResumeUrl(fileUrl);
          setResumeName(file.name);
        } catch (error) {
          console.log("Unable to save resume:", error);
          alert("Your browser could not save the updated resume.");
        }
      }
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handleResumeReset = () => {
    try {
      window.localStorage.removeItem(RESUME_STORAGE_KEY);
    } catch (error) {
      console.log("Unable to clear saved resume:", error);
    }

    setResumeUrl(DEFAULT_RESUME_URL);
    setResumeName("Updated_Resume.pdf");
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 ">
        <img
          src="/hero-bg.jpg"
          alt="Hero image"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Green dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingDots.map((dot, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: dot.left,
              top: dot.top,
              animation: `slow-drift ${dot.duration}s ease-in-out infinite`,
              animationDelay: `${dot.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - text Content */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Software Engineer | Full-Stack Developer
              </span>
            </div>
            {/* Headlines */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-100">
                Building <span className="text-primary glow-text">practical</span>
                <br />
                web solutions with
                <br />
                <span className="font-serif italic font-normal text-white">
                  purpose.
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                Hi, I&apos;m Sujit Kumar Gupta — a tech enthusiast with hands-on experience in web and full-stack development. I enjoy building responsive applications, learning new tools quickly, and turning ideas into polished products.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button
                size="lg"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Contact Me <ArrowRight className="w-5 h-5" />
              </Button>
              <div className="flex flex-wrap gap-3">
                <AnimatedBorderButton onClick={handleResumeOpen}>
                  <Download className="w-5 h-5" />
                  View Resume
                </AnimatedBorderButton>
                <Button
                  type="button"
                  size="lg"
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-none"
                  onClick={() => resumeInputRef.current?.click()}
                >
                  <Upload className="w-5 h-5" />
                  Update Resume
                </Button>
                <Button
                  type="button"
                  size="lg"
                  className="bg-transparent border border-border text-foreground hover:bg-surface shadow-none"
                  onClick={handleResumeReset}
                >
                  <RotateCcw className="w-5 h-5" />
                  Reset
                </Button>
                <input
                  ref={resumeInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleResumeChange}
                  className="hidden"
                />
              </div>
            </div>
            <p className="text-sm text-muted-foreground animate-fade-in animation-delay-400">
              Current resume: {resumeName}. Updates are saved in this browser only.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-500">
              <span className="text-sm text-muted-foreground">Connect:</span>
              {[
                { icon: Github, href: "https://github.com/SujitKumarGupta" },
                { icon: Linkedin, href: "https://www.linkedin.com/in/sujit-kumar-gupta-60abb4337/" },
                { icon: Twitter, href: "#" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  {<social.icon className="w-5 h-5" />}
                </a>
              ))}
            </div>
          </div>
          {/* Right Column - Profile image */}
          <div className="relative animate-fade-in animation-delay-300">
            {/* Profile Image */}
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/my-profile-photo.png"
                  alt="Sujit Kumar Gupta"
                  className="w-full aspect-4/5 object-cover rounded-2xl"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for internships & projects
                    </span>
                  </div>
                </div>
                {/* Stats Badge */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">B.Tech CSE</div>
                  <div className="text-xs text-muted-foreground">
                    Jain (Deemed-to-be) University • 2022–2026
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Skills Section */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-sm text-muted-foreground mb-6 text-center">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="shrink-0 px-8 py-4">
                  <span className="text-xl font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in animation-delay-800">
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary"
        >
          <span className="text-sm uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
