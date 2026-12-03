import { useDocumentTitle } from '../hooks/useDocumentTitle'
import SqlViewer from '../components/SqlViewer'
import ResultTable from '../components/ResultTable'
import { sqlQueries } from '../data/sql'
import { ArrowLeft, Download } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SqlExplorer() {
  useDocumentTitle('SQL Explorer — Case Study', 'Kumpulan query SQL yang dipakai untuk analisis.')
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink mb-6">
        <ArrowLeft size={14} /> Kembali
      </Link>

      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold tracking-wider uppercase text-brand-700">Deep-Dive</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink mt-1">SQL Explorer</h1>
          <p className="mt-2 text-muted max-w-2xl">Setiap query di bawah punya satu pertanyaan bisnis, SQL yang sudah dibersihkan, dan snapshot hasil aslinya.</p>
        </div>
        <a href="/downloads/queries.sql" download className="inline-flex items-center gap-1.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium px-4 py-2">
          <Download size={14} /> Unduh .sql
        </a>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-8">
        <aside className="lg:sticky lg:top-24 self-start">
          <p className="text-[11px] uppercase tracking-wider text-muted font-semibold mb-2">Daftar Query</p>
          <ul className="space-y-1">
            {sqlQueries.map((q) => (
              <li key={q.id}>
                <a href={`#${q.id}`} className="block px-3 py-2 text-sm rounded-lg text-muted hover:bg-brand-50 hover:text-ink transition-colors">
                  <span className="font-mono text-[11px] text-brand-700 mr-1">{q.id}</span>
                  {q.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="space-y-12">
          {sqlQueries.map((q) => (
            <section key={q.id} id={q.id} className="scroll-mt-24">
              <div className="flex items-baseline gap-2">
                <span className="text-[11px] font-mono text-brand-700">{q.id}</span>
                <h2 className="text-lg font-bold text-ink">{q.title}</h2>
              </div>
              <p className="mt-1 text-sm text-muted">{q.question}</p>

              <div className="mt-4"><SqlViewer sql={q.sql} sqlId={`${q.id}.sql`} /></div>

              <div className="mt-3">
                <p className="text-[11px] uppercase tracking-wider text-muted font-semibold mb-2">Hasil (snapshot)</p>
                <ResultTable columns={q.result.columns} rows={q.result.rows} />
              </div>

              <div className="mt-3 rounded-xl bg-brand-50 border border-line p-3 text-sm text-ink">
                <span className="font-semibold">Insight: </span>{q.insight}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}