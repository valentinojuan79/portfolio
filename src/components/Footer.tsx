export default function Footer() {
  return (
    <footer className="relative z-10 h-14 border-t border-slate-200 bg-transparent dark:border-white/10">
      <div className="flex h-full items-center justify-center px-6">
        <p className="text-center text-xs text-slate-500 dark:text-white/40">
          © {new Date().getFullYear()} Valentino Juan
        </p>
      </div>
    </footer>
  );
}