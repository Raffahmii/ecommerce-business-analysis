export default function Marquee({ items = [], className = '' }) {
  const loop = [...items, ...items]
  return (
    <div
      className={`relative overflow-hidden border-y border-line py-3 ${className}`}
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
      }}
    >
      <div className="flex gap-10 whitespace-nowrap animate-[marquee_28s_linear_infinite] w-max">
        {loop.map((it, i) => (
          <span key={i} className="text-sm font-medium text-muted">
            {it}
            <span className="ml-10 text-brand-300">·</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </div>
  )
}