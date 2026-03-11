"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { User, Zap, FolderOpen, Briefcase, MessageSquare, TrendingUp, ArrowRight } from "lucide-react"
import { api } from "@/lib/api"

const sections = [
  { label: "About", href: "/admin/about", icon: User, color: "cyan", description: "Profil ma'lumotlari" },
  { label: "Skills", href: "/admin/skills", icon: Zap, color: "yellow", description: "Ko'nikmalar va darajalar" },
  { label: "Projects", href: "/admin/projects", icon: FolderOpen, color: "purple", description: "Portfolio loyihalari" },
  { label: "Experience", href: "/admin/experience", icon: Briefcase, color: "green", description: "Ish tajribasi" },
  { label: "Messages", href: "/admin/messages", icon: MessageSquare, color: "orange", description: "Aloqa xabarlari" },
]

const colorMap: Record<string, string> = {
  cyan: "bg-cyan-500/10 border-cyan-500/20 text-cyan-500",
  yellow: "bg-yellow-500/10 border-yellow-500/20 text-yellow-500",
  purple: "bg-purple-500/10 border-purple-500/20 text-purple-500",
  green: "bg-green-500/10 border-green-500/20 text-green-500",
  orange: "bg-orange-500/10 border-orange-500/20 text-orange-500",
}

export default function DashboardPage() {
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [about, skills, projects, experiences] = await Promise.allSettled([
          api.adminGetAbout(),
          api.adminGetSkills(),
          api.adminGetProjects(),
          api.adminGetExperiences(),
        ])
        setCounts({
          about: about.status === "fulfilled" ? about.value?.length || 0 : 0,
          skills: skills.status === "fulfilled" ? skills.value?.length || 0 : 0,
          projects: projects.status === "fulfilled" ? projects.value?.length || 0 : 0,
          experience: experiences.status === "fulfilled" ? experiences.value?.length || 0 : 0,
        })
      } catch {
        // ignore
      } finally {
        setLoading(false)
      }
    }
    fetchCounts()
  }, [])

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp className="w-6 h-6 text-cyan-500" />
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        </div>
        <p className="text-gray-400">Portfolio ma'lumotlarini boshqaring</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: "About", key: "about", icon: User },
          { label: "Skills", key: "skills", icon: Zap },
          { label: "Projects", key: "projects", icon: FolderOpen },
          { label: "Experience", key: "experience", icon: Briefcase },
        ].map(({ label, key, icon: Icon }) => (
          <div
            key={key}
            className="bg-[#16161d] border border-[#27272f] rounded-xl p-5 hover:border-cyan-500/30 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-gray-400 text-sm">{label}</p>
              <Icon size={18} className="text-cyan-500" />
            </div>
            <p className="text-3xl font-bold text-white">
              {loading ? (
                <span className="inline-block w-8 h-7 bg-[#27272f] rounded animate-pulse" />
              ) : (
                counts[key] || 0
              )}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Access */}
      <div>
        <h2 className="text-white font-semibold mb-4">Tez kirish</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="bg-[#16161d] border border-[#27272f] rounded-xl p-5 hover:border-cyan-500/30 transition-all duration-200 group flex items-start gap-4"
            >
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${colorMap[section.color]}`}>
                <section.icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium mb-1">{section.label}</p>
                <p className="text-gray-500 text-sm">{section.description}</p>
              </div>
              <ArrowRight size={16} className="text-gray-600 group-hover:text-cyan-500 transition-colors flex-shrink-0 mt-1" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
