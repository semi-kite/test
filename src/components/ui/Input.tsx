import { InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base shadow-sm
      placeholder:text-slate-400
      focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-slate-400
      ${props.className ?? ""}`}
    />
  );
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base shadow-sm
      placeholder:text-slate-400
      focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-slate-400
      ${props.className ?? ""}`}
    />
  );
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base shadow-sm
      focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-slate-400
      ${props.className ?? ""}`}
    />
  );
}
