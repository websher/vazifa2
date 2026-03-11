"use client"

import Link from "next/link"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import useSWR from "swr"
import { API_URLS, fetcher, Project } from "@/lib/api"

// Fallback projects in case API is empty
const fallbackProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A modern online shopping platform with cart, checkout, and payment integration. Built with React and Tailwind CSS.",
    image: null,
    technologies: "React, Tailwind, TypeScript",
    demo_link: "#",
    repo_link: "#",
    order: 1,
  },
  {
    id: 2,
    title: "Analytics Dashboard",
    description: "Real-time analytics dashboard with interactive charts and data visualization for business insights.",
    image: null,
    technologies: "React, Recharts, API",
    demo_link: "#",
    repo_link: "#",
    order: 2,
  },
]

export function Projects() {
  const { data: apiProjects, isLoading } = useSWR<Project[]>(API_URLS.projects, fetcher)
  
  const projects = apiProjects && apiProjects.length > 0 ? apiProjects : fallbackProjects

  return (
    <section id="projects" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Featured Projects</h2>
          <div className="w-16 h-1 bg-cyan-500 mx-auto mb-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Here are some of my recent works that showcase my skills in building modern web applications.
          </p>
        </div>
        
        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
          </div>
        )}
        
        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => {
            const tags = project.technologies.split(",").map(t => t.trim())
            
            return (
              <div
                key={project.id}
                className="bg-[#16161d] border border-[#27272f] rounded-xl overflow-hidden hover:border-cyan-500/50 transition-colors group"
              >
                {/* Project Image */}
                <div className="relative h-48 bg-secondary overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg?height=200&width=400"}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                {/* Project Info */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 bg-secondary text-muted-foreground rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  {/* Buttons */}
                  <div className="flex gap-3">
                    <Button asChild size="sm" className="flex-1 bg-cyan-500 text-white hover:bg-cyan-600">
                      <Link href={project.demo_link || "#"} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={16} className="mr-2" />
                        Live Demo
                      </Link>
                    </Button>
                    <Button asChild size="sm" variant="outline" className="flex-1 border-[#27272f] text-white hover:bg-[#1e1e28]">
                      <Link href={project.repo_link || "#"} target="_blank" rel="noopener noreferrer">
                        <Github size={16} className="mr-2" />
                        GitHub
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        
        {/* View More Link */}
        <div className="text-center mt-8">
          <p className="text-muted-foreground">
            Want to see more?{" "}
            <Link
              href="https://github.com/theumarov62"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-500 hover:underline"
            >
              Visit my GitHub
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
