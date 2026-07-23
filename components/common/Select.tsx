export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500" {...props} />;
}
