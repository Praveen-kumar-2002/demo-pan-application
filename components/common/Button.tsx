export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

export function Button({ children, variant = 'primary', className = '', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  const base = 'rounded-full px-4 py-2 font-medium transition';
  const styles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
    ghost: 'bg-transparent text-slate-700 hover:bg-slate-100'
  };
  return <button className={`${base} ${styles[variant]} ${className}`.trim()} {...props}>{children}</button>;
}
