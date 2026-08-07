function SectionHeader({
  title,
  action,
  onClick,
}) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h2 className="text-2xl font-semibold text-slate-900">
        {title}
      </h2>

      {action && (
        <button
          onClick={onClick}
          className="text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700"
        >
          {action}
        </button>
      )}
    </div>
  );
}

export default SectionHeader;