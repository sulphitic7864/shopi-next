import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format } from "date-fns";

export function cn(...inputs: import('clsx').ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPhoneNumber(phoneNumberString?: string | null): string {
  if (!phoneNumberString) {
    return ''; // Return 'N/A' or an empty string if no number is provided
  }

  // Remove all non-digit characters from the phone number string
  const cleaned = String(phoneNumberString).replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{3,4})$/);

  if (match) {
    return `${match[1]} ${match[2]} ${match[3]}`;
  }
  return cleaned;
}

export function formatDateTime(dateString?: string | null): string {
  if (!dateString) return "";

  const parsedDate = new Date(dateString);

  if (isNaN(parsedDate.getTime())) {
    return ""; 
  }

  return format(parsedDate, "yyyy-MM-dd HH:mm:ss");
}

export function jsonToString(data: unknown): string {
  try {
    return JSON.stringify(data);
  } catch (error) {
    console.error("jsonToString error:", error);
    return "";
  }
}

export function stringToJson<T = unknown>(str?: string | null): T | null {
  if (!str) return null;
  try {
    return JSON.parse(str) as T;
  } catch (error) {
    console.error("stringToJson error:", error);
    return null;
  }
}
