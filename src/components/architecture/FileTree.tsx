"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export interface TreeNode {
  name: string;
  type: "file" | "folder";
  description: string;
  tag?: string;
  children?: TreeNode[];
}

const tagColors: Record<string, string> = {
  "Server Component": "bg-violet-500/20 text-violet-300 border-violet-500/30",
  "Client Component": "bg-blue-500/20 text-blue-300 border-blue-500/30",
  "Use Case": "bg-amber-500/20 text-amber-300 border-amber-500/30",
  "Entity": "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  "Interface": "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  "Repository": "bg-orange-500/20 text-orange-300 border-orange-500/30",
  "Controller": "bg-pink-500/20 text-pink-300 border-pink-500/30",
  "DTO": "bg-rose-500/20 text-rose-300 border-rose-500/30",
  "Module": "bg-slate-500/20 text-slate-300 border-slate-500/30",
  "Bootstrap": "bg-slate-500/20 text-slate-300 border-slate-500/30",
  "API Client": "bg-teal-500/20 text-teal-300 border-teal-500/30",
  "Utility": "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  "Test": "bg-green-500/20 text-green-300 border-green-500/30",
  "CSS": "bg-purple-500/20 text-purple-300 border-purple-500/30",
  "Next.js": "bg-white/10 text-white border-white/20",
  "NestJS": "bg-red-500/20 text-red-300 border-red-500/30",
};

function FileIcon({ name, type }: { name: string; type: "file" | "folder" }) {
  if (type === "folder") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-amber-400 shrink-0">
        <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/>
      </svg>
    );
  }
  const ext = name.split(".").pop();
  const colors: Record<string, string> = {
    tsx: "text-blue-400", ts: "text-blue-500", css: "text-purple-400",
    js: "text-yellow-400", json: "text-orange-400", md: "text-slate-400",
  };
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`shrink-0 ${colors[ext ?? ""] ?? "text-slate-400"}`}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}

function TreeNodeRow({
  node,
  depth,
  onHover,
}: {
  node: TreeNode;
  depth: number;
  onHover: (node: TreeNode | null) => void;
}) {
  const [open, setOpen] = useState(depth < 2);
  const hasChildren = node.children && node.children.length > 0;

  return (
    <div>
      <div
        className="flex items-center gap-1.5 py-[3px] px-2 rounded-md hover:bg-[#1E293B] cursor-pointer group transition-colors duration-150"
        style={{ paddingLeft: `${depth * 14 + 8}px` }}
        onMouseEnter={() => onHover(node)}
        onMouseLeave={() => onHover(null)}
        onClick={() => hasChildren && setOpen((o) => !o)}
      >
        {hasChildren && (
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            className={`shrink-0 text-slate-500 transition-transform duration-150 ${open ? "rotate-90" : ""}`}
            fill="currentColor"
          >
            <path d="M3 2l4 3-4 3V2z" />
          </svg>
        )}
        {!hasChildren && <span className="w-[10px] shrink-0" />}
        <FileIcon name={node.name} type={node.type} />
        <span className="text-xs text-slate-300 group-hover:text-white transition-colors font-mono truncate">
          {node.name}
        </span>
      </div>
      {hasChildren && open && (
        <div>
          {node.children!.map((child) => (
            <TreeNodeRow
              key={child.name + depth}
              node={child}
              depth={depth + 1}
              onHover={onHover}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function FileTree({
  root,
  title,
  badge,
}: {
  root: TreeNode;
  title: string;
  badge: string;
}) {
  const [hovered, setHovered] = useState<TreeNode | null>(null);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-semibold text-[#22C55E] tracking-widest uppercase">{title}</span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20">{badge}</span>
      </div>

      <div className="flex gap-3 flex-1 min-h-0">
        {/* Tree */}
        <div className="flex-1 bg-[#0B1120] border border-[#475569]/30 rounded-xl p-3 overflow-y-auto min-w-0 font-mono">
          <TreeNodeRow node={root} depth={0} onHover={setHovered} />
        </div>

        {/* Info panel */}
        <div className="w-52 shrink-0">
          <AnimatePresence mode="wait">
            {hovered ? (
              <motion.div
                key={hovered.name}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="bg-[#1E293B] border border-[#475569]/40 rounded-xl p-4 sticky top-0"
              >
                <div className="flex items-center gap-2 mb-2">
                  <FileIcon name={hovered.name} type={hovered.type} />
                  <span className="text-xs font-semibold text-white font-mono truncate">{hovered.name}</span>
                </div>
                {hovered.tag && (
                  <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full border font-medium mb-3 ${tagColors[hovered.tag] ?? "bg-slate-500/20 text-slate-300 border-slate-500/30"}`}>
                    {hovered.tag}
                  </span>
                )}
                <p className="text-xs text-slate-400 leading-relaxed">{hovered.description}</p>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-[#0B1120] border border-[#475569]/20 rounded-xl p-4 flex items-center justify-center h-24"
              >
                <p className="text-xs text-slate-600 text-center">Hover a file or folder to see its purpose</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
