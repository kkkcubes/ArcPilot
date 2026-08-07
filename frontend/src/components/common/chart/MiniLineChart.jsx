function MiniLineChart() {
  return (
    <svg
      viewBox="0 0 120 36"
      className="mt-5 h-10 w-full"
      fill="none"
    >
      <path
        d="M2 26
           C12 30,18 12,28 18
           S48 28,58 16
           S78 32,88 18
           S108 28,118 10"
        stroke="#4F46E5"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default MiniLineChart;