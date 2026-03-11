"use client"

import { useState, useEffect, useCallback } from "react"
import { Plus, Pencil, Trash2, Loader2, X, Check, User } from "lucide-react"
import { api, About } from "@/lib/api"

const empty: Partial<About> = { name: "", role: "", bio: "", image: "", cv_link: "" }

export default function AboutAdminPage() {
  const [items, setItems] = useState<About[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<number | null>(null)
  const [modal, setModal] = useState<{ open: boolean; edit: About | null }>({ open: false, edit: null })
  const [form, setForm] = useState<Partial<About>>(empty)
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(null)

  const showToast = (msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const data = await api.adminGetAbout()
      setItems(Array.isArray(data) ? data : [])
    } catch { setItems([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const openAdd = () => { setForm(empty); setModal({ open: true, edit: null }) }
  const openEdit = (item: About) => { setForm({ ...item }); setModal({ open: true, edit: item }) }
  const closeModal = () => setModal({ open: false, edit: null })

  const handleSave = async () => {
    setSaving(true)
    try {
      if (modal.edit) {
        await api.adminUpdateAbout(modal.edit.id, form)
        showToast("Muvaffaqiyatli yangilandi")
      } else {
        await api.adminCreateAbout(form)
        showToast("Muvaffaqiyatli qo'shildi")
      }
      closeModal()
      fetchData()
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Xato yuz berdi", "err")
    } finally { setSaving(false) }
  }

  const handleDelete = async (id: number) => {
    if (!confirm("O'chirishni tasdiqlaysizmi?")) return
    setDeleting(id)
    try {
      await api.adminDeleteAbout(id)
      showToast("O'chirildi")
      fetchData()
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Xato yuz berdi", "err")
    } finally { setDeleting(null) }
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium shadow-lg transition-all ${toast.type === "ok" ? "bg-green-500/20 border border-green-500/30 text-green-400" : "bg-red-500/20 border border-red-500/30 text-red-400"}`}>
          {toast.type === "ok" ? <Check size={16} /> : <X size={16} />}
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center">
            <User size={18} className="text-cyan-500" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">About</h1>
            <p className="text-gray-500 text-xs">{items.length} ta yozuv</p>
          </div>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-medium rounded-xl transition-colors">
          <Plus size={16} /> Qo'shish
        </button>
      </div>

      {/* Table */}
      <div className="bg-[#16161d] border border-[#27272f] rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-6 h-6 text-cyan-500 animate-spin" />
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-16 text-gray-500">Ma'lumot yo'q</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#27272f]">
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Ism</th>
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Rol</th>
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Bio</th>
                <th className="px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272f]">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-[#1e1e28] transition-colors">
                  <td className="px-5 py-4 text-white text-sm font-medium">{item.name}</td>
                  <td className="px-5 py-4 text-gray-400 text-sm">{item.role}</td>
                  <td className="px-5 py-4 text-gray-500 text-sm hidden sm:table-cell max-w-xs truncate">{item.bio}</td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center gap-2 justify-end">
                      <button onClick={() => openEdit(item)} className="p-2 text-gray-400 hover:text-cyan-500 hover:bg-cyan-500/10 rounded-lg transition-all">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => handleDelete(item.id)} disabled={deleting === item.id} className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all disabled:opacity-50">
                        {deleting === item.id ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {modal.open && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4">
          <div className="bg-[#16161d] border border-[#27272f] rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-[#27272f]">
              <h2 className="text-white font-semibold">{modal.edit ? "Tahrirlash" : "Yangi qo'shish"}</h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-white p-1 rounded-lg transition-colors"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              {[
                { key: "name", label: "Ism", placeholder: "Asadbek" },
                { key: "role", label: "Rol", placeholder: "Frontend Developer" },
                { key: "bio", label: "Bio", placeholder: "Men haqimda..." },
                { key: "image", label: "Rasm URL", placeholder: "https://..." },
                { key: "cv_link", label: "CV Link", placeholder: "https://..." },
              ].map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="block text-sm text-gray-300 mb-1.5">{label}</label>
                  {key === "bio" ? (
                    <textarea
                      rows={3}
                      value={(form as Record<string, string>)[key] || ""}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      placeholder={placeholder}
                      className="w-full px-4 py-3 bg-[#1e1e28] border border-[#27272f] rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500/40 transition-all resize-none text-sm"
                    />
                  ) : (
                    <input
                      type="text"
                      value={(form as Record<string, string>)[key] || ""}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      placeholder={placeholder}
                      className="w-full px-4 py-3 bg-[#1e1e28] border border-[#27272f] rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500/40 transition-all text-sm"
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-3 p-6 border-t border-[#27272f]">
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
