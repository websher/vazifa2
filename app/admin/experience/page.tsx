"use client"

import { useState, useEffect, useCallback } from "react"
import { Plus, Pencil, Trash2, Loader2, X, Check, Briefcase } from "lucide-react"
import { api, Experience } from "@/lib/api"

const empty: Partial<Experience> = {
  role: "",
  company: "",
  start_date: "",
  end_date: "",
  description: "",
}

export default function ExperienceAdminPage() {
  const [items, setItems] = useState<Experience[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<number | null>(null)
  const [modal, setModal] = useState<{ open: boolean; edit: Experience | null }>({ open: false, edit: null })
  const [form, setForm] = useState<Partial<Experience>>(empty)
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(null)

  const showToast = (msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const data = await api.adminGetExperiences()
      setItems(Array.isArray(data) ? data : [])
    } catch {
      setItems([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const openAdd = () => { setForm(empty); setModal({ open: true, edit: null }) }
  const openEdit = (item: Experience) => { setForm({ ...item }); setModal({ open: true, edit: item }) }
  const closeModal = () => setModal({ open: false, edit: null })

  const handleSave = async () => {
    setSaving(true)
    try {
      if (modal.edit) {
        await api.adminUpdateExperience(modal.edit.id, form)
        showToast("Yangilandi")
      } else {
        await api.adminCreateExperience(form)
        showToast("Qo'shildi")
      }
      closeModal()
      fetchData()
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Xato yuz berdi", "err")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("O'chirishni tasdiqlaysizmi?")) return
    setDeleting(id)
    try {
      await api.adminDeleteExperience(id)
      showToast("O'chirildi")
      fetchData()
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Xato yuz berdi", "err")
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium shadow-lg ${toast.type === "ok" ? "bg-green-500/20 border border-green-500/30 text-green-400" : "bg-red-500/20 border border-red-500/30 text-red-400"}`}>
          {toast.type === "ok" ? <Check size={16} /> : <X size={16} />}
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-green-500/10 border border-green-500/20 rounded-xl flex items-center justify-center">
            <Briefcase size={18} className="text-green-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Experience</h1>
            <p className="text-gray-500 text-xs">{items.length} ta tajriba</p>
          </div>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-medium rounded-xl transition-colors"
        >
          <Plus size={16} /> Qo'shish
        </button>
      </div>

      {/* Timeline List */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-6 h-6 text-cyan-500 animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <div className="bg-[#16161d] border border-[#27272f] rounded-2xl text-center py-16 text-gray-500">
          Tajriba ma'lumotlari yo'q
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-[#16161d] border border-[#27272f] rounded-2xl p-5 hover:border-cyan-500/20 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="text-white font-semibold text-sm">{item.role}</h3>
                    <span className="text-xs px-2 py-0.5 bg-cyan-500/10 text-cyan-500 border border-cyan-500/20 rounded-full">
                      {item.start_date} – {item.end_date}
                    </span>
                  </div>
                  <p className="text-cyan-400 text-sm mb-2">{item.company}</p>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    onClick={() => openEdit(item)}
                    className="p-2 text-gray-400 hover:text-cyan-500 hover:bg-cyan-500/10 rounded-lg transition-all"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    disabled={deleting === item.id}
                    className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all disabled:opacity-50"
                  >
                    {deleting === item.id ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modal.open && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4">
          <div className="bg-[#16161d] border border-[#27272f] rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-[#27272f]">
              <h2 className="text-white font-semibold">{modal.edit ? "Tajribani tahrirlash" : "Yangi tajriba"}</h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-white p-1 rounded-lg transition-colors">
                <X size={18} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Lavozim / Ta'lim</label>
                <input
                  type="text"
                  value={form.role || ""}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  placeholder="Frontend Developer / Bachelor's in CS"
                  className="w-full px-4 py-3 bg-[#1e1e28] border border-[#27272f] rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Kompaniya / Universitet</label>
                <input
                  type="text"
                  value={form.company || ""}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Tech Company Inc."
                  className="w-full px-4 py-3 bg-[#1e1e28] border border-[#27272f] rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-300 mb-1.5">Boshlanish</label>
                  <input
                    type="text"
                    value={form.start_date || ""}
                    onChange={(e) => setForm({ ...form, start_date: e.target.value })}
                    placeholder="2022"
                    className="w-full px-4 py-3 bg-[#1e1e28] border border-[#27272f] rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-300 mb-1.5">Tugash</label>
                  <input
                    type="text"
                    value={form.end_date || ""}
                    onChange={(e) => setForm({ ...form, end_date: e.target.value })}
                    placeholder="Present"
                    className="w-full px-4 py-3 bg-[#1e1e28] border border-[#27272f] rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Tavsif</label>
                <textarea
                  rows={4}
                  value={form.description || ""}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Bu ish/ta'lim haqida..."
                  className="w-full px-4 py-3 bg-[#1e1e28] border border-[#27272f] rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 text-sm resize-none"
                />
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-[#27272f]">
              <button
                onClick={closeModal}
                className="flex-1 py-2.5 border border-[#27272f] text-gray-400 hover:text-white rounded-xl text-sm transition-colors"
              >
                Bekor
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-600 disabled:opacity-60 text-white rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2"
              >
                {saving ? <><Loader2 size={15} className="animate-spin" /> Saqlanmoqda...</> : "Saqlash"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
