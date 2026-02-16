"use client";
// src/components/ui/modal.tsx
import * as React from "react";
import { cn } from "@/utils/utils";
import { BiX } from "react-icons/bi"; // using lucide-react for icon

// --- Modal Root ---
interface ModalProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  onClose: () => void;
}
const Modal = React.forwardRef<HTMLDivElement, ModalProps>(
  ({ open, onClose, className, children, ...props }, ref) => {
    if (!open) return null;

    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          ref={ref}
          className={cn(
            "bg-background rounded-lg shadow-lg w-full max-w-lg mx-4 animate-in fade-in zoom-in-95 relative",
            className
          )}
          onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          {...props}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-500 hover:text-red-500 dark:hover:text-gray-300 transition"
          >
            <BiX className="w-5 h-5" />
          </button>

          {children}
        </div>
      </div>
    );
  }
);
Modal.displayName = "Modal";

// --- ModalHeader ---
const ModalHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6 border-b", className)}
    {...props}
  />
));
ModalHeader.displayName = "ModalHeader";

// --- ModalTitle ---
const ModalTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h2
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));
ModalTitle.displayName = "ModalTitle";

// --- ModalContent ---
const ModalContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6", className)} {...props} />
));
ModalContent.displayName = "ModalContent";

// --- ModalFooter ---
const ModalFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex justify-end gap-2 p-6 border-t", className)}
    {...props}
  />
));
ModalFooter.displayName = "ModalFooter";

// Export all
export { Modal, ModalHeader, ModalTitle, ModalContent, ModalFooter };
