"use client";

import { useState, useCallback, createContext, useContext } from "react";
import { cn } from "@/utils/utils";

type Placement =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

type Toast = {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "destructive" | "success" | "error" | "warning" | "info";
  isOutline?: boolean;
  placement?: Placement;
};

const ToastContext = createContext<{
  toast: (toast: Omit<Toast, "id">) => void;
} | null>(null);

// 🔹 Mapping toast placement to TailwindCSS positioning
const placementClasses: Record<Placement, string> = {
  "top-left": "top-4 left-4",
  "top-right": "top-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "bottom-right": "bottom-4 right-4", // default
};

// 🔹 Class mappings for the toast variants
const variantClasses = {
  default: {
    solid: "border bg-background text-foreground",
    outline:
      "bg-[hsl(var(--background))] border-gray-300 text-gray-800 dark:border-gray-700 dark:text-gray-100",
  },
  destructive: {
    solid: "bg-red-600 text-white",
    outline:
      "bg-[hsl(var(--background))] border-red-500 text-red-800 dark:border-red-600 dark:text-red-400",
  },
  success: {
    solid: "bg-green-600 text-white",
    outline:
      "bg-[hsl(var(--background))] border-green-500 text-green-800 dark:border-green-600 dark:text-green-400",
  },
  error: {
    solid: "bg-red-600 text-white",
    outline:
      "bg-[hsl(var(--background))] border-red-500 text-red-800 dark:border-red-600 dark:text-red-400",
  },
  warning: {
    solid: "bg-yellow-600 text-white",
    outline:
      "bg-[hsl(var(--background))] border-yellow-500 text-yellow-800 dark:border-yellow-600 dark:text-yellow-400",
  },
  info: {
    solid: "bg-blue-600 text-white",
    outline:
      "bg-[hsl(var(--background))] border-blue-500 text-blue-800 dark:border-blue-600 dark:text-blue-400",
  },
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((toast: Omit<Toast, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast = {
      isOutline: toast.isOutline ?? true,
      placement: toast.placement ?? "bottom-right", // 🔹 default placement
      ...toast,
    };
    setToasts((prev) => [...prev, { id, ...newToast }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  }, []);

  const handleClose = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // 🔹 Group toasts by placement
  const groupedToasts = toasts.reduce<Record<Placement, Toast[]>>(
    (acc, t) => {
      const place = t.placement ?? "bottom-right";
      if (!acc[place]) acc[place] = [];
      acc[place].push(t);
      return acc;
    },
    {
      "top-left": [],
      "top-right": [],
      "bottom-left": [],
      "bottom-right": [],
    }
  );

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}

      {Object.entries(groupedToasts).map(([place, toastList]) =>
        toastList.length > 0 ? (
          <div
            key={place}
            className={cn(
              "fixed space-y-2 z-50",
              placementClasses[place as Placement]
            )}
          >
            {toastList.map((t) => {
              const variant = t.variant || "default";
              const style = t.isOutline ? "outline" : "solid";
              const classes = variantClasses[variant][style];

              return (
                <div
                  key={t.id}
                  className={cn(
                    "md:max-w-[40vw] max-w-[70vw] relative rounded-md p-4 pr-10 shadow-md border flex items-start space-x-4",
                    classes
                  )}
                >
                  <div className="flex-1">
                    <strong>{t.title}</strong>
                    {t.description && (
                      <div className="text-sm">{t.description}</div>
                    )}
                  </div>
                  <button
                    onClick={() => handleClose(t.id)}
                    className="absolute top-1 right-2 p-1 rounded-full text-current hover:bg-gray-200 dark:hover:bg-gray-800"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              );
            })}
          </div>
        ) : null
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
