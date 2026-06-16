"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center gap-4">
      <p className="text-[#F8FAFC] text-lg">{error.message}</p>
      <button
        onClick={reset}
        className="px-4 py-2 bg-[#22C55E] text-[#0F172A] font-semibold rounded-lg hover:bg-[#16A34A] transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
