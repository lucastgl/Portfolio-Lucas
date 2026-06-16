export default function Footer() {
  return (
    <footer className="border-t border-[#475569]/30 py-8 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
        <p suppressHydrationWarning>
          © {new Date().getFullYear()} Lucas García Lauman
        </p>
        <p>
          Built with Next.js · Motion · Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
