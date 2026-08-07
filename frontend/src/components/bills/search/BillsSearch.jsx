import { Search } from "lucide-react";

function BillsSearch({
  value,
  onChange,
}) {
  return (
    <div className="relative w-full md:max-w-md">
      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search bills..."
        className="
          w-full
          rounded-2xl
          border
          border-slate-200
          bg-white
          py-3
          pl-11
          pr-4
          text-sm
          outline-none
          transition
          focus:border-indigo-500
          focus:ring-2
          focus:ring-indigo-100
        "
      />
    </div>
  );
}

export default BillsSearch;