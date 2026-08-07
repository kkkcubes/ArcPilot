import clsx from "clsx";

function BillStatusBadge({ status }) {

  const normalizedStatus =
    status?.toUpperCase() || "";

  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",

        normalizedStatus === "PAID" &&
          "bg-green-100 text-green-700",

        normalizedStatus === "PENDING" &&
          "bg-amber-100 text-amber-700",

        normalizedStatus === "DELAYED" &&
          "bg-red-100 text-red-700"
      )}
    >
      {normalizedStatus.charAt(0) +
        normalizedStatus.slice(1).toLowerCase()}
    </span>
  );
}

export default BillStatusBadge;