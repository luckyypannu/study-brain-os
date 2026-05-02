/**
 * StatCard — reusable metric card for the dashboard
 *
 * Props:
 *  label      string   — metric name
 *  value      string|number — main number
 *  icon       JSX      — icon element
 *  accent     string   — tailwind color class for the icon bg (e.g. 'violet')
 *  trend      string   — optional trend text (e.g. '+12%')
 *  trendUp    bool     — true = green, false = red, undefined = neutral
 */
export default function StatCard({ label, value, icon, accent = 'violet', trend, trendUp }) {
  // Map accent name to actual Tailwind-safe classes
  const accentMap = {
    violet:  { bg: 'bg-violet-600/10', text: 'text-violet-400' },
    emerald: { bg: 'bg-emerald-600/10', text: 'text-emerald-400' },
    amber:   { bg: 'bg-amber-600/10',   text: 'text-amber-400' },
    red:     { bg: 'bg-red-600/10',     text: 'text-red-400' },
    blue:    { bg: 'bg-blue-600/10',    text: 'text-blue-400' },
  }

  const colors = accentMap[accent] || accentMap.violet

  return (
    <div className="bg-[#141414] border border-[#2A2A2A] rounded-2xl p-5 hover:border-[#3F3F46] transition-colors duration-200 group">

      {/* Icon + label row */}
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg ${colors.bg}`}>
          <span className={colors.text}>{icon}</span>
        </div>
        {trend !== undefined && (
          <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
            trendUp === true  ? 'bg-emerald-600/10 text-emerald-400' :
            trendUp === false ? 'bg-red-600/10 text-red-400' :
                                'bg-zinc-800 text-zinc-500'
          }`}>
            {trend}
          </span>
        )}
      </div>

      {/* Value */}
      <p className="text-2xl font-semibold text-zinc-100 tracking-tight mb-0.5">
        {value}
      </p>

      {/* Label */}
      <p className="text-xs text-zinc-500 font-medium">{label}</p>
    </div>
  )
}