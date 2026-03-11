"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { api } from "@/lib/api"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "mahkamovdeveloper@example.com",
    href: "mailto:mahkamovdeveloper@example.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+998 (91) 125-13-40",
    href: "tel:+998911251340",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Tashkent, Uzbekistan",
    href: null,
  },
]

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/mhkmv17" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Send, label: "Telegram", href: "https://t.me" },
]

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")
    
    try {
      await api.sendContact(formData)
      setSubmitStatus("success")
      setFormData({ name: "", email: "", message: "" })
    } catch {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Get In Touch</h2>
          <div className="w-16 h-1 bg-cyan-500 mx-auto mb-4" />
          <p className="text-muted-foreground">
            Let's build something great together!
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 bg-[#16161d] border border-[#27272f] rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 bg-[#16161d] border border-[#27272f] rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 bg-[#16161d] border border-[#27272f] rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-colors resize-none"
                  required
                />
              </div>
              
              {/* Status Messages */}
              {submitStatus === "success" && (
                <div className="flex items-center gap-2 text-green-500 bg-green-500/10 px-4 py-3 rounded-lg">
                  <CheckCircle size={18} />
                  <span>Message sent successfully!</span>
                </div>
              )}
              
              {submitStatus === "error" && (
                <div className="flex items-center gap-2 text-red-500 bg-red-500/10 px-4 py-3 rounded-lg">
                  <AlertCircle size={18} />
                  <span>Failed to send message. Please try again.</span>
                </div>
              )}
              
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-cyan-500 text-white hover:bg-cyan-600 py-3 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={18} className="mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-6">
            {/* Contact Details */}
            <div className="bg-[#16161d] border border-[#27272f] rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6">Contact Information</h3>
              
              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#1e1e28] rounded-lg flex items-center justify-center">
                      <info.icon className="w-5 h-5 text-cyan-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">{info.label}</p>
                      {info.href ? (
                        <Link
                          href={info.href}
                          className="text-white hover:text-cyan-500 transition-colors"
                        >
                          {info.value}
                        </Link>
                      ) : (
                        <p className="text-white">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Social Links */}
            <div className="bg-[#16161d] border border-[#27272f] rounded-xl p-6">
              <h3 className="text-lg font-semibold text-white mb-6">Connect With Me</h3>
              
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-[#1e1e28] border border-[#27272f] rounded-lg text-white hover:bg-[#27272f] transition-colors"
                  >
                    <social.icon size={18} />
                    <span className="text-sm">{social.label}</span>
                  </Link>
                ))}
              </div>
            </div>
            
            {/* Freelance Availability */}
            <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-xl p-6 text-center">
              <h3 className="text-lg font-semibold text-white mb-2">Available for Freelance</h3>
              <p className="text-white/80 text-sm">
                I'm currently available for freelance projects and collaborations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
