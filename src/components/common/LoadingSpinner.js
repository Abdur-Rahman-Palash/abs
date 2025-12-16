'use client';

export default function LoadingSpinner({ size = 6, className = '' }) {
  const s = Number(size);
  const sz = `${s}rem`;
  return (
    <div className={`flex items-center justify-center ${className}`} aria-busy="true">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="animate-spin text-blue-600"
        width={sz}
        height={sz}
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
      </svg>
    </div>
  );
}
