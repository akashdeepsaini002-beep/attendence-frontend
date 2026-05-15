import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

interface AttendanceChartProps {
  data: { name: string; present: number; absent: number; late: number }[]
}

export default function AttendanceChart({ data }: AttendanceChartProps) {
  return (
    <div className="h-72 w-full rounded-[28px] border border-slate-200/80 bg-white/90 p-4 shadow-card dark:border-slate-700/70 dark:bg-slate-900/90">
      <h3 className="mb-4 text-base font-semibold text-slate-900 dark:text-white">Weekly attendance</h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <defs>
            <linearGradient id="presentGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.6} />
              <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.06} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.4} />
          <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
          <YAxis tickLine={false} axisLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
          <Tooltip
            contentStyle={{ borderRadius: 18, border: '1px solid rgba(148,163,184,0.2)' }}
            labelStyle={{ fontWeight: 600 }}
          />
          <Area type="monotone" dataKey="present" stroke="#6366f1" fillOpacity={1} fill="url(#presentGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
