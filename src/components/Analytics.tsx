import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Activity, Cpu, Target, Zap } from 'lucide-react';
import SectionShell from './SectionShell';
import Counter from './Counter';

const throughput = [
  { t: '09:00', v: 82 },
  { t: '10:00', v: 88 },
  { t: '11:00', v: 91 },
  { t: '12:00', v: 76 },
  { t: '01:00', v: 84 },
  { t: '02:00', v: 89 },
  { t: '03:00', v: 94 },
];

const latency = [
  { t: 'Mon', v: 86 },
  { t: 'Tue', v: 89 },
  { t: 'Wed', v: 92 },
  { t: 'Thu', v: 88 },
  { t: 'Fri', v: 95 },
  { t: 'Sat', v: 90 },
  { t: 'Sun', v: 93 },
];

const classSplit = [
  { name: 'Attentive', value: 62, fill: '#22d3ee' },
  { name: 'Distracted', value: 20, fill: '#a855f7' },
  { name: 'Sleeping', value: 10, fill: '#38bdf8' },
  { name: 'Talking', value: 8, fill: '#e879f9' },
];

const bars = [
  { t: 'S1', v: 96 },
  { t: 'S2', v: 84 },
  { t: 'S3', v: 91 },
  { t: 'S4', v: 72 },
  { t: 'S5', v: 88 },
  { t: 'S6', v: 79 },
];

const kpis = [
  {
    icon: Target,
    label: 'Students Detected',
    to: 42,
    suffix: '',
  },
  {
    icon: Activity,
    label: 'Avg Attention',
    to: 89,
    suffix: '%',
  },
  {
    icon: Zap,
    label: 'Attentive',
    to: 34,
    suffix: '',
  },
  {
    icon: Cpu,
    label: 'Distracted',
    to: 8,
    suffix: '',
  },
];

const tooltipStyle = {
  background: 'rgba(7,11,22,0.9)',
  border: '1px solid rgba(34,211,238,0.3)',
  borderRadius: 12,
  fontSize: 12,
  color: '#e2e8f0',
  backdropFilter: 'blur(8px)',
} as const;

export default function Analytics() {
  return (
    <SectionShell
      id="analytics"
      eyebrow="Classroom Dashboard"
      title={
  <>
    Classroom <span className="neon-text">Analytics</span>
  </>
}
      subtitle="Real-time insights into student attention and classroom behavior."
    >
      {/* KPI row */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k, i) => (
          <motion.div
            key={k.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass flex items-center gap-4 p-5"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-neon-cyan/30 bg-neon-cyan/5">
              <k.icon className="h-6 w-6 text-neon-cyan" />
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-white">
                <Counter to={k.to} suffix={k.suffix} />
              </div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                {k.label}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts grid */}
      <div className="grid gap-5 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass p-6 lg:col-span-2"
        >
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-slate-300">
              Attention Trend
            </h3>
            <span className="font-mono text-[10px] text-neon-cyan">
    Live
</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={throughput}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="t" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis
    domain={[0,100]}
    stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ stroke: '#22d3ee', strokeOpacity: 0.3 }} />
              <Area type="monotone" dataKey="v" stroke="#22d3ee" strokeWidth={2} fill="url(#g1)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass p-6"
        >
          <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-slate-300">
            Behavior Distribution
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={classSplit}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                stroke="none"
              >
                {classSplit.map((c) => (
                  <Cell key={c.name} fill={c.fill} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass p-6"
        >
          <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-slate-300">
            Weekly Attention Score
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={latency}>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="t" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis
    domain={[0,100]}
    stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="v" stroke="#a855f7" strokeWidth={2} dot={{ fill: '#a855f7', r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass p-6 lg:col-span-2"
        >
          <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-slate-300">
            Student-wise Attention
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={bars}>
              <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="t" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis
    domain={[0,100]}
    stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(34,211,238,0.08)' }} />
              <Bar dataKey="v" radius={[6, 6, 0, 0]}>
                {bars.map((b, idx) => (
                  <Cell key={idx} fill={b.v > 85 ? '#a855f7' : '#22d3ee'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </SectionShell>
  );
}
