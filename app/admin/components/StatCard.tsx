import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number | string;
  color?: string;
}

export default function StatCard({ icon: Icon, label, value, color = 'text-[#0f6f8f]' }: StatCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5">
      <div className={`rounded-xl bg-[#f3f7fb] p-3 ${color}`}>
        <Icon size={24} />
      </div>
      <div>
        <div className="text-[26px] font-black leading-tight text-slate-900">{value}</div>
        <div className="mt-0.5 text-[13px] font-extrabold text-slate-500">{label}</div>
      </div>
    </div>
  );
}
