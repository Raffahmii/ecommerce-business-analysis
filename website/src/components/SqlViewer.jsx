import { useState } from 'react'
import { Copy, Check, Database } from 'lucide-react'

const KEYWORDS = /\b(SELECT|FROM|WHERE|GROUP BY|ORDER BY|LIMIT|JOIN|LEFT|RIGHT|INNER|OUTER|ON|AS|WITH|CASE|WHEN|THEN|ELSE|END|HAVING|COUNT|SUM|AVG|ROUND|EXTRACT|FILTER|DISTINCT|DESC|ASC)\b/g
const STRINGS = /('[^']*')/g
const NUMBERS = /\b(\d+(?:\.\d+)?)\b/g
const COMMENTS = /(--[^\n]*)/g

export default function SqlViewer({ sql = '', sqlId = '' }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try { await navigator.clipboard.writeText(sql); setCopied(true); setTimeout(() => setCopied(false), 1600) } catch {}
  }

  // Tokenize: pakai split dengan regex gabungan
  const tokens = []
  let idx = 0
  const pattern = new RegExp(
    `(${COMMENTS.source})|(${STRINGS.source})|(${KEYWORDS.source})|(${NUMBERS.source})|(\\s+)|([\\s\\S])`,
    'g'
  )
  let m
  while ((m = pattern.exec(sql)) !== null) {
    const [full, comment, str, kw, num, space, other] = m
    if (comment) tokens.push({ text: full, cls: 'text-emerald-400 italic' })
    else if (str) tokens.push({ text: full, cls: 'text-amber-300' })
    else if (kw) tokens.push({ text: full, cls: 'text-pink-300 font-semibold' })
    else if (num) tokens.push({ text: full, cls: 'text-sky-300' })
    else if (space) tokens.push({ text: full, cls: '' })
    else tokens.push({ text: full, cls: 'text-slate-200' })
    if (++idx > 5000) break
  }

  return (
    <div className="relative rounded-2xl overflow-hidden border border-brand-800/30">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#1E2B24] border-b border-brand-800/40">
        <div className="flex items-center gap-2 text-[11px] text-brand-300 font-mono">
          <Database size={12} /> {sqlId || 'query.sql'}
        </div>
        <button
          onClick={copy}
          className="inline-flex items-center gap-1 text-[11px] text-brand-200 hover:text-white px-2 py-1 rounded-md hover:bg-white/5 transition-colors"
        >
          {copied ? <><Check size={12} /> tersalin</> : <><Copy size={12} /> copy</>}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto bg-[#14201A] text-xs leading-relaxed font-mono">
        <code>
          {tokens.map((t, i) => (
            <span key={i} className={t.cls}>{t.text}</span>
          ))}
        </code>
      </pre>
    </div>
  )
}