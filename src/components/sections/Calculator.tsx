"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Link from "next/link";

const INDUSTRIES = [
  "Restaurant",
  "Hospital",
  "NGO",
  "E-Commerce",
  "School",
  "Other",
];

interface CalcResult {
  hours_lost_weekly: number;
  urgency_message: string;
}

type FormState = "idle" | "loading" | "result" | "error";

const inputClass =
  "w-full bg-transparent text-white text-base px-4 py-3 rounded-lg outline-none transition-colors duration-200 focus:border-violet-500 placeholder-slate-600";
const inputStyle = { border: "1px solid rgba(255,255,255,0.1)" };
const inputFocusStyle = { border: "1px solid #8B5CF6" };

function InputField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-slate-400">{label}</label>
      {children}
    </div>
  );
}

// Minimal focus border swap via onFocus/onBlur
function StyledInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      {...props}
      className={inputClass}
      style={focused ? inputFocusStyle : inputStyle}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function StyledSelect(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <select
      {...props}
      className={`${inputClass} bg-[#0A0F1E] cursor-pointer`}
      style={focused ? inputFocusStyle : inputStyle}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

export default function Calculator() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const [industry, setIndustry] = useState("");
  const [employees, setEmployees] = useState("");
  const [manualTask, setManualTask] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [result, setResult] = useState<CalcResult | null>(null);

  const handleSubmit = async () => {
    if (!industry || !employees || !manualTask) return;
    setState("loading");
    setResult(null);

    try {
      const res = await fetch("/api/calculator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          industry,
          employees: Number(employees),
          manual_task: manualTask,
        }),
      });

      if (!res.ok) throw new Error("API error");

      const data = (await res.json()) as CalcResult;
      setResult(data);
      setState("result");
    } catch {
      setState("error");
    }
  };

  const handleReset = () => {
    setState("idle");
    setResult(null);
    setIndustry("");
    setEmployees("");
    setManualTask("");
  };

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6"
      aria-label="Cost Calculator"
    >
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Heading */}
          <h2 className="font-display text-2xl md:text-3xl text-white text-center mb-10">
            How much is manual work costing you?
          </h2>

          {/* Glass card */}
          <div className="glass p-8">
            <AnimatePresence mode="wait">
              {/* ── Form State ── */}
              {(state === "idle" || state === "loading" || state === "error") && (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex flex-col gap-5">
                    <InputField label="Your industry">
                      <StyledSelect
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        aria-label="Industry"
                      >
                        <option value="" disabled>
                          Select industry…
                        </option>
                        {INDUSTRIES.map((ind) => (
                          <option key={ind} value={ind}>
                            {ind}
                          </option>
                        ))}
                      </StyledSelect>
                    </InputField>

                    <InputField label="Number of employees">
                      <StyledInput
                        type="number"
                        placeholder="e.g. 12"
                        value={employees}
                        min={1}
                        onChange={(e) => setEmployees(e.target.value)}
                        aria-label="Number of employees"
                      />
                    </InputField>

                    <InputField label="Biggest manual task">
                      <StyledInput
                        type="text"
                        placeholder="e.g. inventory tracking, billing"
                        value={manualTask}
                        onChange={(e) => setManualTask(e.target.value)}
                        aria-label="Biggest manual task"
                      />
                    </InputField>
                  </div>

                  {/* Error message */}
                  {state === "error" && (
                    <p className="text-red-400 text-sm text-center mt-5">
                      Something went wrong. Try again.
                    </p>
                  )}

                  {/* Submit button */}
                  <button
                    onClick={handleSubmit}
                    disabled={state === "loading" || !industry || !employees || !manualTask}
                    className="flex items-center justify-center w-full h-[52px] mt-6 rounded-lg text-white text-sm font-medium transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110"
                    style={{ background: "linear-gradient(135deg, #8B5CF6, #7C3AED)" }}
                    aria-label="Calculate"
                  >
                    {state === "loading" ? (
                      <>
                        <svg
                          className="animate-spin mr-2 h-4 w-4 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4l3-3-3-3V0a12 12 0 100 24v-4l-3 3 3 3v4a12 12 0 010-24z"
                          />
                        </svg>
                        Calculating…
                      </>
                    ) : (
                      "Calculate My Loss"
                    )}
                  </button>
                </motion.div>
              )}

              {/* ── Result State ── */}
              {state === "result" && result && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center text-center gap-0"
                >
                  {/* Big number */}
                  <p className="font-display font-bold text-4xl text-violet-400">
                    ~{result.hours_lost_weekly} hours
                  </p>
                  <p className="text-xs text-slate-500 mt-1">lost per week</p>

                  {/* Urgency message */}
                  <p className="text-sm text-slate-400 italic mt-4 max-w-xs">
                    {result.urgency_message}
                  </p>

                  {/* CTA */}
                  <Link
                    href="/contact"
                    className="text-violet-400 text-sm underline underline-offset-4 mt-6 hover:text-violet-300 transition-colors"
                  >
                    Let&apos;s fix this &rarr;
                  </Link>

                  {/* Reset */}
                  <button
                    onClick={handleReset}
                    className="text-slate-600 text-xs mt-4 hover:text-slate-400 transition-colors"
                  >
                    Calculate again
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
