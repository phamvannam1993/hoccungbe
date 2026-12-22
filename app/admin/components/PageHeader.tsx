import Link from 'next/link';
import { Plus } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  addHref?: string;
  addLabel?: string;
  actions?: React.ReactNode;
}

export default function PageHeader({ title, subtitle, addHref, addLabel = 'Thêm mới', actions }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-[30px] font-black leading-tight text-[#0a5670]">{title}</h1>
        {subtitle && <p className="mt-1 text-[15px] font-semibold text-[#4a6572]">{subtitle}</p>}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {actions}
        {addHref && (
          <Link
            href={addHref}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#ffc93c] px-4 text-sm font-black text-[#4a2e00] transition-colors hover:bg-[#ffbf1f]"
          >
            <Plus size={16} strokeWidth={3} />
            {addLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
