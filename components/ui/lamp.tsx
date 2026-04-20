"use client";
import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const LampContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center w-full z-0", // ❌ removed min-h-screen + bg-slate-950
        className
      )}
    >
      <div className="relative flex w-full items-center justify-center isolate z-0">

        {/* LEFT LIGHT */}
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute right-1/2 h-40 w-[22rem] 
          [--conic-position:from_70deg_at_center_top]
          from-transparent via-cyan-500/40 to-transparent"
        />

        {/* RIGHT LIGHT */}
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute left-1/2 h-40 w-[22rem]
          [--conic-position:from_290deg_at_center_top]
          from-transparent via-cyan-500/40 to-transparent"
        />

        {/* CENTER GLOW */}
        <div className="absolute h-40 w-[28rem] -translate-y-10 rounded-full bg-cyan-500/30 blur-3xl" />

        <motion.div
          initial={{ width: "8rem" }}
          whileInView={{ width: "16rem" }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
          className="absolute h-36 -translate-y-16 rounded-full bg-cyan-400/40 blur-2xl"
        />

        <motion.div
          initial={{ width: "15rem" }}
          whileInView={{ width: "30rem" }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
          className="absolute h-[2px] -translate-y-[5rem] bg-cyan-400/70"
        />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center">
        {children}
      </div>
    </div>
  );
};