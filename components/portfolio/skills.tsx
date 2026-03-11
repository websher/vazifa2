import { Monitor, Code2, Palette, Smartphone, GitBranch, Users } from "lucide-react"

const skills = [
  {
    icon: Monitor,
    title: "Responsive Design",
    description: "Mobile-first approach for all devices",
  },
  {
    icon: Code2,
    title: "Clean Code",
    description: "Maintainable and scalable solutions",
  },
  {
    icon: Palette,
    title: "UI Integration",
    description: "Pixel-perfect Figma to code",
  },
  {
    icon: Smartphone,
    title: "Cross-Browser",
    description: "Compatible across all browsers",
  },
  {
    icon: GitBranch,
    title: "Version Control",
    description: "Git workflow & collaboration",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Agile methodologies & communication",
  },
]

const proficiency = [
  { name: "React.js", level: 95 },
  { name: "JavaScript/ES6+", level: 90 },
  { name: "TypeScript", level: 85 },
  { name: "Tailwind CSS", level: 92 },
  { name: "HTML5/CSS3", level: 90 },
  { name: "Git & GitHub", level: 88 },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Skills & Expertise</h2>
          <div className="w-16 h-1 bg-cyan-500 mx-auto" />
        </div>
        
        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="bg-[#16161d] border border-[#27272f] rounded-xl p-6 hover:border-cyan-500/50 transition-colors"
            >
              <skill.icon className="w-10 h-10 text-cyan-500 mb-4" />
              <h3 className="font-semibold text-foreground mb-2">{skill.title}</h3>
              <p className="text-sm text-muted-foreground">{skill.description}</p>
            </div>
          ))}
        </div>
        
        {/* Technical Proficiency */}
        <div className="bg-card border border-border rounded-xl p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-foreground mb-8 text-center">Technical Proficiency</h3>
          
          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-6">
            {proficiency.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-white">{skill.name}</span>
                  <span className="text-sm text-cyan-500">{skill.level}%</span>
                </div>
                <div className="h-2 bg-[#1e1e28] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-cyan-500 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
