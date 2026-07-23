import Link from 'next/link';

export default function NotFound() {
  return <div className="p-8 text-center"><h2 className="text-2xl font-bold">Page not found</h2><p className="mt-2 text-slate-600">The requested page does not exist.</p><Link href="/" className="mt-4 inline-block text-blue-600">Return home</Link></div>;
}
