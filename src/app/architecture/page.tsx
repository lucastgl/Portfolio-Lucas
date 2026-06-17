import FileTree from "@/components/architecture/FileTree";
import ConnectionDiagram from "@/components/architecture/ConnectionDiagram";
import SolidSection from "@/components/architecture/SolidSection";
import { frontendTree, backendTree } from "@/components/architecture/treeData";

export const metadata = {
  title: "Architecture · Lucas García Lauman",
  description: "How this fullstack portfolio works internally — Clean Architecture, SOLID principles, Next.js Server Components, and NestJS.",
};

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F8FAFC]">
      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20 space-y-28">
        {/* Hero */}
        <section className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase mb-4">
            Under the hood
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
            How this project
            <br />
            <span className="text-[#22C55E]">works internally</span>
          </h1>
          <p className="text-slate-400 leading-relaxed">
            This portfolio is itself a fullstack project — a demonstration of the same
            engineering practices I apply at work. Next.js frontend consuming a NestJS backend
            built with Clean Architecture and SOLID principles.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {["Next.js 16", "NestJS", "Clean Architecture", "SOLID", "TypeScript", "Framer Motion", "Jest"].map((t) => (
              <span key={t} className="text-xs px-3 py-1 rounded-full bg-[#1E293B] border border-[#475569]/40 text-slate-400 font-mono">
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Project Structure */}
        <section>
          <p className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase mb-2">
            Project Structure
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Folder by folder
          </h2>
          <p className="text-slate-500 text-sm mb-10">
            Hover any file or folder to see its purpose.
          </p>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="min-h-[480px]">
              <FileTree root={frontendTree} title="Frontend" badge="Next.js 16" />
            </div>
            <div className="min-h-[480px]">
              <FileTree root={backendTree} title="Backend" badge="NestJS" />
            </div>
          </div>
        </section>

        {/* Connection Diagram */}
        <section>
          <p className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase mb-2">
            Architecture
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-10">
            Frontend meets Backend
          </h2>
          <ConnectionDiagram />
        </section>

        {/* SOLID + Clean Architecture */}
        <section>
          <SolidSection />
        </section>
      </main>

      <footer className="border-t border-[#475569]/20 mt-20 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <p>Lucas García Lauman · Architecture Overview</p>
          <a href="/" className="hover:text-slate-400 transition-colors cursor-pointer">
            ← Back to Portfolio
          </a>
        </div>
      </footer>
    </div>
  );
}
