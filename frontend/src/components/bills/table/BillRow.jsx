import ServiceIcon from "../../common/service-icon/ServiceIcon";
import BillStatusBadge from "../status/BillStatusBadge";
import EditButton from "../actions/EditButton";
import DeleteButton from "../actions/DeleteButton";
import PayButton from "../actions/PayButton";

function BillRow({
  bill,
  onEdit,
  onDelete,
  onPay,
}) {

  const isPaid =
    bill.status?.toUpperCase() === "PAID";

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-200 hover:shadow-md lg:flex-row lg:items-center lg:justify-between">

      <div className="flex items-center gap-4">
        <ServiceIcon category={bill.category} />

        <div>
          <h3 className="text-base font-semibold text-slate-900">
            {bill.title}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Due: {bill.dueDate}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6">

        <div className="text-right">
          <p className="text-lg font-bold text-slate-900">
            ${bill.amount}
          </p>

          <p className="text-sm text-slate-500">
            {bill.recurring ? "Recurring" : "One-time"}
          </p>
        </div>

        <BillStatusBadge status={bill.status} />

        <div className="flex flex-wrap items-center gap-2">

          <EditButton
            onClick={() => onEdit(bill)}
          />

          <DeleteButton
            onClick={() => onDelete(bill.id)}
          />

          <PayButton
            disabled={isPaid}
            onClick={() => onPay(bill)}
          >
            {isPaid ? "Paid" : "Pay"}
          </PayButton>

        </div>

      </div>

    </div>
  );
}

export default BillRow;