"use client"

import Link from "next/link"
import { Github, Linkedin, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import useSWR from "swr"
import { API_URLS, fetcher, About } from "@/lib/api"

export function Hero() {
  const { data: aboutData } = useSWR<About[]>(API_URLS.about, fetcher)
  
  // Get the main about info (last entry with proper data)
  const about = aboutData?.find(item => item.name === "Asadbek") || aboutData?.[aboutData.length - 1]

  return (
    <section className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6">
              <span className="text-lg">👋</span>
              <span className="text-sm text-muted-foreground">Hello, I'm {about?.name || "Muhammaddiyor"}</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 text-balance">
              {about?.role || "Frontend"}<br />Developer
            </h1>
            
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto lg:mx-0">
              {about?.bio || "I build interactive and responsive web experiences."}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-8">
              <Button asChild className="bg-cyan-500 text-white hover:bg-cyan-600 px-6 py-2.5">
                <Link href="#projects">View My Work</Link>
              </Button>
              <Button asChild variant="outline" className="border-cyan-500/50 text-white hover:bg-cyan-500/10 px-6 py-2.5">
                <Link href="#contact">Contact Me</Link>
              </Button>
            </div>
            
            {/* Social Links */}
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </Link>
              <Link
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Telegram"
              >
                <Send size={20} />
              </Link>
            </div>
          </div>
          
          {/* Image */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-cyan-500/5 rounded-full blur-3xl" />
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-cyan-500/30">
                <div className="w-full h-full bg-gradient-to-br from-cyan-500/10 to-[#1e1e28] flex items-center justify-center">
                  {about?.image ? (
                    <img 
                      src={about.image} 
                      alt={`${about.name} - ${about.role}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img 
                      src="/placeholder.svg?height=400&width=400" 
                      alt="Asadbek - Frontend Developer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="flex justify-center mt-12 lg:mt-16">
          <div className="animate-bounce">
            <svg
              className="w-6 h-6 text-muted-foreground"
              fill="none"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
