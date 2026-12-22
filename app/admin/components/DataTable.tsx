interface DataTableProps {
  headers: string[];
  rows: React.ReactNode[][];
  emptyMessage?: string;
}

export default function DataTable({ headers, rows, emptyMessage = 'Không có dữ liệu' }: DataTableProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-[#d6e7ef] bg-white shadow-[0_1px_2px_rgba(15,111,143,.06)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#d6e7ef] bg-[#f6fbfd]">
            {headers.map((h, i) => (
              <th key={i} scope="col" className="whitespace-nowrap px-4 py-3 text-left text-xs font-extrabold uppercase tracking-[.04em] text-[#4a6572]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={headers.length} className="py-10 text-center font-semibold text-slate-400">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, ri) => (
              <tr
                key={ri}
                className="border-b border-[#e6f0f5] transition-colors last:border-b-0 hover:bg-[#f3f9fc]"
              >
                {row.map((cell, ci) => (
                  <td key={ci} className="px-4 py-3 align-middle text-slate-800">
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
