import { Code2, Palette, Zap, Users } from "lucide-react"

const features = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable and scalable code.",
  },
  {
    icon: Palette,
    title: "UI/UX Focus",
    description: "Pixel-perfect designs with attention to detail.",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimized and fast web applications.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Team player with strong communication.",
  },
]

const techStack = [
  { name: "HTML", icon: "🌐" },
  { name: "CSS", icon: "🎨" },
  { name: "JavaScript", icon: "⚡" },
  { name: "React", icon: "⚛️" },
  { name: "Tailwind", icon: "💨" },
  { name: "Figma", icon: "🎯" },
  { name: "TypeScript", icon: "📘" },
  { name: "Git", icon: "📦" },
]

const stats = [
  { value: "3+", label: "Years Exp" },
  { value: "50+", label: "Projects" },
  { value: "20+", label: "Happy Clients" },
]

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="w-16 h-1 bg-cyan-500 mx-auto" />
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - About Text & Features */}
          <div>
            <div className="bg-card border border-border rounded-xl p-6 mb-6">
              <p className="text-muted-foreground mb-4">
                I'm a passionate Frontend Developer with a strong focus on creating beautiful, functional, and user-friendly web experiences. With expertise in modern web technologies, I transform ideas into reality.
              </p>
              <p className="text-muted-foreground mb-4">
                My journey in web development started with a curiosity for how things work on the web, and it has evolved into a career where I get to solve problems and build amazing products every day.
              </p>
              <p className="text-muted-foreground">
                When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or learning about the latest design trends.
              </p>
            </div>
            
            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="bg-[#16161d] border border-[#27272f] rounded-xl p-4 hover:border-cyan-500/50 transition-colors"
                >
                  <feature.icon className="w-8 h-8 text-cyan-500 mb-3" />
                  <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Column - Tech Stack & Stats */}
          <div>
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-lg font-semibold text-foreground mb-6">Tech Stack</h3>
              
              <div className="grid grid-cols-4 gap-4 mb-8">
                {techStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex flex-col items-center p-3 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors"
                  >
                    <span className="text-2xl mb-2">{tech.icon}</span>
                    <span className="text-xs text-muted-foreground">{tech.name}</span>
                  </div>
                ))}
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="text-center p-4 bg-[#1e1e28] rounded-lg"
                  >
                    <div className="text-2xl font-bold text-cyan-500 mb-1">{stat.value}</div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
