export function Modal({ children, title }: { children: React.ReactNode; title: string }) {
  return <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><h3 className="text-lg font-semibold">{title}</h3><div className="mt-4">{children}</div></div>;
}
