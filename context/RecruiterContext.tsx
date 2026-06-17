"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

type ViewMode = "dev" | "recruiter";

interface RecruiterContextType {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
}

const RecruiterContext = createContext<RecruiterContextType | undefined>(undefined);

export function RecruiterProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ViewMode>("dev");

  useEffect(() => {
    const stored = localStorage.getItem("portfolio-mode") as ViewMode;
    if (stored === "dev" || stored === "recruiter") {
      setModeState(stored);
    }
  }, []);

  const setMode = (newMode: ViewMode) => {
    setModeState(newMode);
    localStorage.setItem("portfolio-mode", newMode);
  };

  return (
    <RecruiterContext.Provider value={{ mode, setMode }}>
      {children}
    </RecruiterContext.Provider>
  );
}

export function useRecruiterMode() {
  const context = useContext(RecruiterContext);
  if (!context) {
    throw new Error("useRecruiterMode must be used within a RecruiterProvider");
  }
  return context;
}
