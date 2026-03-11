"use client"

import { useState, useEffect, useCallback } from "react"
import { Plus, Pencil, Trash2, Loader2, X, Check, FolderOpen, ExternalLink, Github } from "lucide-react"
import { api, Project } from "@/lib/api"

const empty: Partial<Project> = { title: "", description: "", image: "", technologies: "", demo_link: "", repo_link: "", order: 1 }

export default function ProjectsAdminPage() {
  const [items, setItems] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<number | null>(null)
  const [modal, setModal] = useState<{ open: boolean; edit: Project | null }>({ open: false, edit: null })
  const [form, setForm] = useState<Partial<Project>>(empty)
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(null)

  const showToast = (msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const data = await api.adminGetProjects()
      setItems(Array.isArray(data) ? data : [])
    } catch { setItems([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const openAdd = () => { setForm(empty); setModal({ open: true, edit: null }) }
  const openEdit = (item: Project) => { setForm({ ...item }); setModal({ open: true, edit: item }) }
  const closeModal = () => setModal({ open: false, edit: null })

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = { ...form, order: Number(form.order) }
      if (modal.edit) {
        await api.adminUpdateProject(modal.edit.id, payload)
        showToast("Yangilandi")
      } else {
        await api.adminCreateProject(payload)
        showToast("Qo'shildi")
      }
      closeModal(); fetchData()
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Xato", "err")
    } finally { setSaving(false) }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("O'chirishni tasdiqlaysizmi?")) return
    setDeleting(id)
    try {
      await api.adminDeleteProject(id)
      showToast("O'chirildi"); fetchData()
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Xato", "err")
    } finally { setDeleting(null) }
  }

  return (
    <div className="max-w-5xl mx-auto">
      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium shadow-lg ${toast.type === "ok" ? "bg-green-500/20 border border-green-500/30 text-green-400" : "bg-red-500/20 border border-red-500/30 text-red-400"}`}>
          {toast.type === "ok" ? <Check size={16} /> : <X size={16} />} {toast.msg}
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-purple-500/10 border border-purple-500/20 rounded-xl flex items-center justify-center">
            <FolderOpen size={18} className="text-purple-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Projects</h1>
            <p className="text-gray-500 text-xs">{items.length} ta loyiha</p>
          </div>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-medium rounded-xl transition-colors">
          <Plus size={16} /> Qo'shish
        </button>
      </div>

      {/* Cards Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-16"><Loader2 className="w-6 h-6 text-cyan-500 animate-spin" /></div>
      ) : items.length === 0 ? (
        <div className="bg-[#16161d] border border-[#27272f] rounded-2xl text-center py-16 text-gray-500">Loyihalar yo'q</div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((item) => (
            <div key={item.id} className="bg-[#16161d] border border-[#27272f] rounded-2xl p-5 hover:border-cyan-500/20 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-white font-semibold text-sm">{item.title}</h3>
                <div className="flex items-center gap-1.5 ml-2 flex-shrink-0">
                  <button onClick={() => openEdit(item)} className="p-1.5 text-gray-400 hover:text-cyan-500 hover:bg-cyan-500/10 rounded-lg transition-all"><Pencil size={14} /></button>
                  <button onClick={() => handleDelete(item.id)} disabled={deleting === item.id} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all disabled:opacity-50">
                    {deleting === item.id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                  </button>
                </div>
              </div>
              <p className="text-gray-500 text-xs mb-3 line-clamp-2">{item.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {item.technologies.split(",").map((t) => (
                  <span key={t.trim()} className="px-2 py-0.5 bg-[#1e1e28] border border-[#27272f] text-gray-400 text-xs rounded-full">{t.trim()}</span>
                ))}
              </div>
              <div className="flex gap-3">
                {item.demo_link && (
                  <a href={item.demo_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-cyan-500 hover:text-cyan-400 transition-colors">
                    <ExternalLink size={12} /> Demo
                  </a>
                )}
                {item.repo_link && (
                  <a href={item.repo_link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
                    <Github size={12} /> GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {modal.open && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4">
          <div className="bg-[#16161d] border border-[#27272f] rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-[#27272f] sticky top-0 bg-[#16161d]">
              <h2 className="text-white font-semibold">{modal.edit ? "Loyihani tahrirlash" : "Yangi loyiha"}</h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-white p-1 rounded-lg transition-colors"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { key: "title", label: "Loyiha nomi", placeholder: "Todo App" },
                { key: "description", label: "Tavsif", placeholder: "Loyiha haqida...", textarea: true },
                { key: "technologies", label: "Texnologiyalar", placeholder: "React, TypeScript, Node.js" },
                { key: "demo_link", label: "Demo URL", placeholder: "https://myproject.com" },
                { key: "repo_link", label: "GitHub URL", placeholder: "https://github.com/..." },
                { key: "image", label: "Rasm URL (ixtiyoriy)", placeholder: "https://..." },
                { key: "order", label: "Tartib", placeholder: "1", number: true },
              ].map(({ key, label, placeholder, textarea, number }) => (
                <div key={key}>
                  <label className="block text-sm text-gray-300 mb-1.5">{label}</label>
                  {textarea ? (
                    <textarea rows={3} value={(form as Record<string, string | number>)[key] as string || ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} className="w-full px-4 py-3 bg-[#1e1e28] border border-[#27272f] rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 text-sm resize-none" />
                  ) : (
                    <input type={number ? "number" : "text"} value={(form as Record<string, string | number>)[key] as string || ""} onChange={(e) => setForm({ ...form, [key]: number ? Number(e.target.value) : e.target.value })} placeholder={placeholder} className="w-full px-4 py-3 bg-[#1e1e28] border border-[#27272f] rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 text-sm" />
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-3 p-6 border-t border-[#27272f] sticky bottom-0 bg-[#16161d]">
              <button onClick={closeModal} className="flex-1 py-2.5 border border-[#27272f] text-gray-400 hover:text-white rounded-xl text-sm transition-colors">Bekor</button>
              <button onClick={handleSave} disabled={saving} className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-600 disabled:opacity-60 text-white rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2">
                {saving ? <><Loader2 size={15} className="animate-spin" /> Saqlanmoqda...</> : "Saqlash"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
