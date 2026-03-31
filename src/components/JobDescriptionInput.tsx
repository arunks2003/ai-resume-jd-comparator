"use client";

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  isLoading: boolean;
}

export default function JobDescriptionInput({ value, onChange, isLoading }: JobDescriptionInputProps) {
  const charCount = value.length;
  const maxChars = 3000;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label
          htmlFor="job-description"
          className="block text-sm font-semibold text-gray-300 tracking-wide uppercase"
        >
          Job Description
        </label>
        <span className={`text-xs tabular-nums ${charCount > maxChars ? "text-red-400" : "text-gray-500"}`}>
          {charCount.toLocaleString()} / {maxChars.toLocaleString()}
        </span>
      </div>
      <textarea
        id="job-description"
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, maxChars))}
        disabled={isLoading}
        placeholder="Paste the full job description here..."
        rows={8}
        className="w-full px-4 py-3 rounded-2xl bg-white/[0.03] border border-gray-700/50 text-gray-200 placeholder-gray-600
          focus:outline-none focus:ring-2 focus:ring-violet-500/40 focus:border-violet-500/50
          transition-all duration-300 resize-none text-sm leading-relaxed
          disabled:opacity-50 disabled:cursor-not-allowed"
      />
    </div>
  );
}
