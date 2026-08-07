function RecommendationSummary({ recommendations }) {
  const total = recommendations.length;

  const pending = recommendations.filter(
    (r) => r.status === "PENDING"
  ).length;

  const approved = recommendations.filter(
    (r) => r.status === "APPROVED"
  ).length;

  const highPriority = recommendations.filter(
    (r) => r.priority === "HIGH"
  ).length;

  const cards = [
    {
      title: "Total",
      value: total,
    },
    {
      title: "Pending",
      value: pending,
    },
    {
      title: "Approved",
      value: approved,
    },
    {
      title: "High Priority",
      value: highPriority,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <p className="text-sm text-slate-500">
            {card.title}
          </p>

          <p className="mt-2 text-3xl font-bold">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}

export default RecommendationSummary;