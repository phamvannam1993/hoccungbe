import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number | string;
  color?: string;
}

export default function StatCard({ icon: Icon, label, value, color = 'text-[#0f6f8f]' }: StatCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[#d6e7ef] bg-white p-5 shadow-[0_1px_2px_rgba(15,111,143,.06)]">
      <div className={`rounded-xl bg-[#eef6fa] p-3 ${color}`}>
        <Icon size={24} />
      </div>
      <div>
        <div className="text-[26px] font-black leading-tight text-[#13323f]">{value}</div>
        <div className="mt-0.5 text-[13px] font-extrabold text-slate-500">{label}</div>
      </div>
    </div>
  );
}
