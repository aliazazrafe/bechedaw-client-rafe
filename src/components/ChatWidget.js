'use client';
import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { MessageCircle, X, Send, Loader2 } from 'lucide-react';
import { publicApi } from '@/lib/api';
export default function ChatWidget() {
  const [open, setOpen] = useState(false), [input, setInput] = useState(''), [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState([{ role: 'model', text: 'Hi! I\'m Bechedaw Assistant. Tell me what you\'re looking for, e.g. "used phone under 20000 in Dhaka".' }]);
  const end = useRef();
  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [msgs, busy]);
  async function send(e) {
    e.preventDefault(); if (!input.trim() || busy) return;
    const text = input.trim(); setInput(''); const next = [...msgs, { role: 'user', text }]; setMsgs(next); setBusy(true);
    try {
      const r = await publicApi('/ai/chat', { method: 'POST', body: { message: text, history: msgs.slice(1) } });
      setMsgs([...next, { role: 'model', text: r.reply, listings: r.listings }]);
    } catch (err) { setMsgs([...next, { role: 'model', text: `⚠️ ${err.message}` }]); } finally { setBusy(false); }
  }
  return (
    <>
      {open && <div className="card fixed bottom-24 right-4 z-[60] flex h-[28rem] w-[calc(100%-2rem)] max-w-sm flex-col overflow-hidden">
        <div className="bg-brand-600 px-4 py-3 font-semibold text-white">Bechedaw Assistant</div>
        <div className="flex-1 space-y-3 overflow-y-auto p-3 text-sm">
          {msgs.map((m, i) => <div key={i} className={m.role === 'user' ? 'text-right' : ''}><div className={`inline-block max-w-[85%] whitespace-pre-wrap rounded-xl px-3 py-2 ${m.role === 'user' ? 'bg-brand-600 text-white' : 'bg-ink/5'}`}>{m.text}</div>
            {m.listings?.length > 0 && <div className="mt-2 space-y-1 text-left">{m.listings.map((l) => <Link key={l.id} href={l.link} className="block rounded-lg border border-brand-100 bg-brand-50 px-3 py-1.5 text-xs hover:bg-brand-100">{l.title} · ৳{l.priceBDT.toLocaleString()}</Link>)}</div>}</div>)}
          {busy && <div className="flex items-center gap-2 text-ink/60"><Loader2 size={14} className="animate-spin" />Thinking…</div>}<div ref={end} />
        </div>
        <form onSubmit={send} className="flex gap-2 border-t p-2"><input value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="Ask me anything…" className="input" /><button className="btn-primary px-3" disabled={busy}><Send size={16} /></button></form>
      </div>}
      <button onClick={() => setOpen(!open)} aria-label="AI assistant" className="fixed bottom-5 right-4 z-[60] grid h-14 w-14 place-items-center rounded-full bg-accent text-ink shadow-lg hover:scale-105 transition">{open ? <X /> : <MessageCircle />}</button>
    </>
  );
}