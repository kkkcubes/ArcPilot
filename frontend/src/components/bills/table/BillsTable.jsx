import BillRow from "./BillRow";

function BillsTable({
  bills,
  onEdit,
  onDelete,
  onPay,
}) {
  if (bills.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-16 text-center shadow-sm">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-indigo-100 text-4xl">
          🧾
        </div>

        <h2 className="mt-6 text-2xl font-bold text-slate-800">
  No Bills Found
</h2>

        <p className="mx-auto mt-3 max-w-md text-slate-500">
  No bills match your current search or filters.
  Create a new bill or adjust your filters to see
  your payment schedule.
</p>

        <div className="mt-8 inline-flex rounded-full bg-indigo-100 px-5 py-3 text-sm font-medium text-indigo-700">
          Click "Add Bill" to create a new bill
        </div>

      </div>
    );
  }

  return (
    <div className="space-y-4">
      {bills.map((bill) => (
        <BillRow
          key={bill.id}
          bill={bill}
          onEdit={onEdit}
          onDelete={onDelete}
          onPay={onPay}
        />
      ))}
    </div>
  );
}

export default BillsTable;