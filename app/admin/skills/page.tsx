"use client"

import { useState, useEffect, useCallback } from "react"
import { Plus, Pencil, Trash2, Loader2, X, Check, Zap } from "lucide-react"
import { api, Skill } from "@/lib/api"

const empty: Partial<Skill> = { name: "", percentage: 80, order: 1, icon: "" }

export default function SkillsAdminPage() {
  const [items, setItems] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState<number | null>(null)
  const [modal, setModal] = useState<{ open: boolean; edit: Skill | null }>({ open: false, edit: null })
  const [form, setForm] = useState<Partial<Skill>>(empty)
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(null)

  const showToast = (msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const data = await api.adminGetSkills()
      setItems(Array.isArray(data) ? data : [])
    } catch { setItems([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const openAdd = () => { setForm(empty); setModal({ open: true, edit: null }) }
  const openEdit = (item: Skill) => { setForm({ ...item }); setModal({ open: true, edit: item }) }
  const closeModal = () => setModal({ open: false, edit: null })

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = { ...form, percentage: Number(form.percentage), order: Number(form.order) }
      if (modal.edit) {
        await api.adminUpdateSkill(modal.edit.id, payload)
        showToast("Yangilandi")
      } else {
        await api.adminCreateSkill(payload)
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
      await api.adminDeleteSkill(id)
      showToast("O'chirildi"); fetchData()
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Xato", "err")
    } finally { setDeleting(null) }
  }

  return (
    <div className="max-w-4xl mx-auto">
      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium shadow-lg ${toast.type === "ok" ? "bg-green-500/20 border border-green-500/30 text-green-400" : "bg-red-500/20 border border-red-500/30 text-red-400"}`}>
          {toast.type === "ok" ? <Check size={16} /> : <X size={16} />} {toast.msg}
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-center justify-center">
            <Zap size={18} className="text-yellow-500" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Skills</h1>
            <p className="text-gray-500 text-xs">{items.length} ta ko'nikma</p>
          </div>
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-white text-sm font-medium rounded-xl transition-colors">
          <Plus size={16} /> Qo'shish
        </button>
      </div>

      <div className="bg-[#16161d] border border-[#27272f] rounded-2xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16"><Loader2 className="w-6 h-6 text-cyan-500 animate-spin" /></div>
        ) : items.length === 0 ? (
          <div className="text-center py-16 text-gray-500">Ma'lumot yo'q</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#27272f]">
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Ko'nikma</th>
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Daraja</th>
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden sm:table-cell">Tartib</th>
                <th className="px-5 py-4 text-right text-xs font-semibold text-gray-400 uppercase tracking-wider">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#27272f]">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-[#1e1e28] transition-colors">
                  <td className="px-5 py-4 text-white text-sm font-medium">{item.name}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-[#1e1e28] rounded-full max-w-[120px]">
                        <div className="h-2 bg-cyan-500 rounded-full" style={{ width: `${item.percentage || 0}%` }} />
                      </div>
                      <span className="text-cyan-500 text-sm font-medium">{item.percentage}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-gray-400 text-sm hidden sm:table-cell">{item.order}</td>
                  <td className="px-5 py-4 text-right">
                    <div className="flex items-center gap-2 justify-end">
                      <button onClick={() => openEdit(item)} className="p-2 text-gray-400 hover:text-cyan-500 hover:bg-cyan-500/10 rounded-lg transition-all"><Pencil size={15} /></button>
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

      {modal.open && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-4">
          <div className="bg-[#16161d] border border-[#27272f] rounded-2xl w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-[#27272f]">
              <h2 className="text-white font-semibold">{modal.edit ? "Tahrirlash" : "Yangi ko'nikma"}</h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-white p-1 rounded-lg transition-colors"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Ko'nikma nomi</label>
                <input type="text" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="React.js" className="w-full px-4 py-3 bg-[#1e1e28] border border-[#27272f] rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 text-sm" />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Daraja: <span className="text-cyan-500">{form.percentage}%</span></label>
                <input type="range" min="0" max="100" value={form.percentage || 0} onChange={(e) => setForm({ ...form, percentage: Number(e.target.value) })} className="w-full accent-cyan-500" />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Tartib</label>
                <input type="number" value={form.order || 1} onChange={(e) => setForm({ ...form, order: Number(e.target.value) })} className="w-full px-4 py-3 bg-[#1e1e28] border border-[#27272f] rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/40 text-sm" />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-1.5">Icon URL (ixtiyoriy)</label>
                <input type="text" value={form.icon || ""} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="https://..." className="w-full px-4 py-3 bg-[#1e1e28] border border-[#27272f] rounded-xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 text-sm" />
              </div>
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
