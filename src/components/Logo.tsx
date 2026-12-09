export default function Logo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#0E7C7B" />
      <circle cx="20" cy="20" r="11" stroke="#FFFFFF" strokeWidth="2.4" />
      <circle cx="20" cy="20" r="5.5" stroke="#F59E0B" strokeWidth="2.2" />
      <path d="M20 9L23 14.5M31 20L25.5 23M20 31L17 25.5M9 20L14.5 17" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
