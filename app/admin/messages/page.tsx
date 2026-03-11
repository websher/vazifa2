"use client"

import { useState, useEffect, useCallback } from "react"
import { Trash2, Loader2, X, Check, MessageSquare, Mail, User, Clock } from "lucide-react"
import { api, ContactMessageResponse } from "@/lib/api"

export default function MessagesAdminPage() {
  const [items, setItems] = useState<ContactMessageResponse[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<number | null>(null)
  const [selected, setSelected] = useState<ContactMessageResponse | null>(null)
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(null)

  const showToast = (msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const data = await api.adminGetMessages()
      setItems(Array.isArray(data) ? data : [])
    } catch {
      setItems([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  const handleDelete = async (id: number) => {
    if (!confirm("Xabarni o'chirishni tasdiqlaysizmi?")) return
    setDeleting(id)
    try {
      await api.adminDeleteMessage(id)
      showToast("Xabar o'chirildi")
      if (selected?.id === id) setSelected(null)
      fetchData()
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : "Xato yuz berdi", "err")
    } finally {
      setDeleting(null)
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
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
          <div className="w-9 h-9 bg-orange-500/10 border border-orange-500/20 rounded-xl flex items-center justify-center">
            <MessageSquare size={18} className="text-orange-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Messages</h1>
            <p className="text-gray-500 text-xs">{items.length} ta xabar</p>
          </div>
        </div>
        <button
          onClick={fetchData}
          className="flex items-center gap-2 px-4 py-2.5 border border-[#27272f] text-gray-400 hover:text-white hover:border-[#3a3a46] text-sm font-medium rounded-xl transition-colors"
        >
          Yangilash
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 className="w-6 h-6 text-cyan-500 animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <div className="bg-[#16161d] border border-[#27272f] rounded-2xl text-center py-16">
          <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-500">Hali xabarlar yo'q</p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-4">
          {/* Messages List */}
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelected(item)}
                className={`bg-[#16161d] border rounded-2xl p-4 cursor-pointer transition-all ${selected?.id === item.id ? "border-cyan-500/40 bg-cyan-500/5" : "border-[#27272f] hover:border-[#3a3a46]"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-7 h-7 bg-[#1e1e28] rounded-full flex items-center justify-center flex-shrink-0">
                        <User size={13} className="text-gray-400" />
                      </div>
                      <span className="text-white text-sm font-medium truncate">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-500 text-xs mb-2 ml-9">
                      <Mail size={11} />
                      <span className="truncate">{item.email}</span>
                    </div>
                    <p className="text-gray-400 text-xs ml-9 line-clamp-2">{item.message}</p>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(item.id) }}
                    disabled={deleting === item.id}
                    className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all flex-shrink-0 disabled:opacity-50"
                  >
                    {deleting === item.id ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Message Detail */}
          <div className="lg:sticky lg:top-20">
            {selected ? (
              <div className="bg-[#16161d] border border-[#27272f] rounded-2xl p-6">
                <div className="flex items-start justify-between mb-5">
                  <h2 className="text-white font-semibold">Xabar tafsiloti</h2>
                  <button
                    onClick={() => setSelected(null)}
                    className="text-gray-400 hover:text-white p-1 rounded-lg transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-4 border-b border-[#27272f]">
                    <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center">
                      <User size={18} className="text-cyan-500" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{selected.name}</p>
                      <a href={`mailto:${selected.email}`} className="text-cyan-500 text-sm hover:text-cyan-400 transition-colors">
                        {selected.email}
                      </a>
                    </div>
                  </div>
                  {selected.created_at && (
                    <div className="flex items-center gap-2 text-gray-500 text-xs">
                      <Clock size={13} />
                      <span>{new Date(selected.created_at).toLocaleString("uz-UZ")}</span>
                    </div>
                  )}
                  <div>
                    <p className="text-gray-400 text-xs mb-2 uppercase tracking-wider font-medium">Xabar</p>
                    <div className="bg-[#1e1e28] rounded-xl p-4 text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                      {selected.message}
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <a
                      href={`mailto:${selected.email}`}
                      className="flex-1 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl text-sm font-medium transition-colors text-center"
                    >
                      Javob yozish
                    </a>
                    <button
                      onClick={() => handleDelete(selected.id)}
                      disabled={deleting === selected.id}
                      className="flex items-center gap-2 px-4 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl text-sm transition-colors disabled:opacity-50"
                    >
                      {deleting === selected.id ? <Loader2 size={15} className="animate-spin" /> : <Trash2 size={15} />}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-[#16161d] border border-[#27272f] rounded-2xl p-8 text-center">
                <MessageSquare className="w-10 h-10 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 text-sm">Xabarni tanlang</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
