function RecommendationFilters({
  filter,
  onFilterChange,
}) {
  const filters = [
    "ALL",
    "PENDING",
    "APPROVED",
    "HIGH",
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {filters.map((value) => (
        <button
          key={value}
          onClick={() => onFilterChange(value)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            filter === value
              ? "bg-indigo-600 text-white"
              : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          {value}
        </button>
      ))}
    </div>
  );
}

export default RecommendationFilters;