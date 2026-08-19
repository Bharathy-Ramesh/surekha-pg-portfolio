"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Workflow } from "@/data/projects";

function Arrow() {
  return (
    <span className="hidden text-blue sm:inline" aria-hidden="true">
      →
    </span>
  );
}

function DownArrow() {
  return (
    <span className="text-blue" aria-hidden="true">
      ↓
    </span>
  );
}

function Node({ label }: { label: string }) {
  return (
    <span className="inline-flex min-h-11 items-center justify-center border border-line bg-paper-raised px-3 py-2 text-center text-sm text-navy">
      {label}
    </span>
  );
}

function LinearFlow({ nodes }: { nodes: string[] }) {
  const reduce = useReducedMotion();

  return (
    <ol className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
      {nodes.map((node, index) => (
        <li key={node} className="flex items-center gap-2">
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.35 }}
            className="contents"
          >
            <Node label={node} />
            {index < nodes.length - 1 ? (
              <>
                <span className="sm:hidden">
                  <DownArrow />
                </span>
                <Arrow />
              </>
            ) : null}
          </motion.span>
        </li>
      ))}
    </ol>
  );
}

function ArchitectureFlow({ nodes }: { nodes: string[] }) {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-0">
        <ol className="flex flex-col items-stretch gap-2">
          {nodes.map((node, index) => (
            <li key={node} className="flex flex-col items-center">
              <Node label={node} />
              {index < nodes.length - 1 ? <DownArrow /> : null}
            </li>
          ))}
        </ol>
        <p className="mt-4 border border-dashed border-line-strong bg-paper px-3 py-2 text-center font-mono text-xs text-muted">
          Communication layer: Modbus TCP
        </p>
      </div>
    </div>
  );
}

function InputsToOts({ nodes }: { nodes: string[] }) {
  const inputs = nodes.slice(0, 4);
  const rest = nodes.slice(4);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="grid w-full gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {inputs.map((node) => (
          <Node key={node} label={node} />
        ))}
      </div>
      <p className="font-mono text-xs text-muted">+</p>
      <DownArrow />
      {rest.map((node, index) => (
        <div key={node} className="flex flex-col items-center gap-2">
          <Node label={node} />
          {index < rest.length - 1 ? <DownArrow /> : null}
        </div>
      ))}
    </div>
  );
}

function Scenarios({ nodes }: { nodes: string[] }) {
  return (
    <ol className="grid gap-2 sm:grid-cols-5">
      {nodes.map((node, index) => (
        <li key={node} className="flex items-center gap-2 sm:block">
          <span className="flex min-h-16 items-center justify-center border border-navy-soft bg-navy px-3 py-3 text-center text-sm text-white">
            {node}
          </span>
          {index < nodes.length - 1 ? (
            <span className="text-blue sm:mt-2 sm:block sm:text-center" aria-hidden="true">
              <span className="sm:hidden">→</span>
              <span className="hidden sm:inline">→</span>
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export function EngineeringWorkflow({ workflow }: { workflow: Workflow }) {
  return (
    <figure className="border border-line bg-paper p-5 sm:p-6">
      <figcaption className="mb-4">
        <p className="text-sm font-semibold text-navy">{workflow.title}</p>
        {workflow.caption ? (
          <p className="mt-1 text-xs leading-5 text-muted">{workflow.caption}</p>
        ) : null}
      </figcaption>
      {workflow.kind === "linear" ? <LinearFlow nodes={workflow.nodes} /> : null}
      {workflow.kind === "architecture" ? (
        <ArchitectureFlow nodes={workflow.nodes} />
      ) : null}
      {workflow.kind === "inputs-to-ots" ? (
        <InputsToOts nodes={workflow.nodes} />
      ) : null}
      {workflow.kind === "scenarios" ? <Scenarios nodes={workflow.nodes} /> : null}
    </figure>
  );
}
