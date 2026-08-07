function Sparkline() {
  return (
    <svg
      viewBox="0 0 120 40"
      className="h-10 w-full"
      fill="none"
    >
      <path
        d="M0 28
           C10 30 15 18 25 20
           C35 22 40 10 50 12
           C60 14 65 26 75 18
           C85 10 90 8 100 12
           C110 16 115 8 120 4"
        stroke="#4F46E5"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default Sparkline;