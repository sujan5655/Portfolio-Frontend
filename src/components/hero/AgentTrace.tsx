"use client";

import { motion, useReducedMotion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

type Line =
  | { kind: "cmd"; text: string }
  | { kind: "step"; tool: string; arg: string; time: string }
  | { kind: "result"; text: string }
  | { kind: "answer"; text: string };

function buildTrace(): Line[] {
  const { personal, projects, skills } = portfolio;
  const aiSkills = skills.find((s) => s.icon === "brain")?.items ?? [];
  const stackSample = [...aiSkills.slice(0, 3), "FastAPI", "Node.js", "Next.js"].join(", ");
  const projectSample = projects
    .slice(0, 3)
    .map((p) => p.title.replace(/^AI /, "").toLowerCase())
    .join(", ");

  return [
    { kind: "cmd", text: 'agent.run("Who builds AI agents and full-stack apps?")' },
    { kind: "step", tool: "planner", arg: "split into 2 lookups", time: "0.21s" },
    { kind: "step", tool: "mcp.search", arg: "portfolio.skills", time: "0.48s" },
    { kind: "result", text: stackSample },
    { kind: "step", tool: "mcp.search", arg: "portfolio.projects", time: "0.37s" },
    { kind: "result", text: `${projects.length} found: ${projectSample} …` },
    { kind: "step", tool: "writer", arg: "compose answer", time: "0.62s" },
    {
      kind: "answer",
      text: `${personal.name}: ${personal.titles[0]} and ${personal.titles[personal.titles.length - 1]}.`,
    },
  ];
}

/** Animated "agent run" panel shown in the hero. */
export default function AgentTrace() {
  const reduce = useReducedMotion();
  const lines = buildTrace();

  return (
    <div
      data-theme="dark"
      role="img"
      aria-label="Illustration of an AI agent run that looks up this portfolio's skills and projects"
      className="relative overflow-hidden rounded-2xl border border-line bg-raised text-fg shadow-[0_30px_60px_-25px_rgba(30,41,59,0.45)]"
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
        </div>
        <span className="font-mono text-[11px] text-subtle">langgraph · run 0427</span>
      </div>

      <ol className="space-y-2.5 px-5 py-5 font-mono text-[12.5px] leading-relaxed sm:text-[13px]">
        {lines.map((line, i) => (
          <motion.li
            key={i}
            initial={reduce ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reduce ? 0 : 0.5 + i * 0.32, duration: 0.35 }}
          >
            {line.kind === "cmd" && (
              <p className="text-fg">
                <span className="select-none text-signal">$ </span>
                {line.text}
              </p>
            )}
            {line.kind === "step" && (
              <p className="flex gap-3">
                <span className="w-24 shrink-0 text-accent">{line.tool}</span>
                <span className="flex-1 truncate text-muted">{line.arg}</span>
                <span className="text-subtle">{line.time}</span>
              </p>
            )}
            {line.kind === "result" && (
              <p className="truncate pl-4 text-subtle">
                <span className="text-success">✓ </span>
                {line.text}
              </p>
            )}
            {line.kind === "answer" && (
              <p className="mt-3 rounded-lg border border-line bg-surface px-3 py-2.5 text-fg">
                {line.text}
                <span
                  aria-hidden
                  className="animate-caret ml-1 inline-block h-[1.05em] w-[0.55em] translate-y-[2px] bg-signal"
                />
              </p>
            )}
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
