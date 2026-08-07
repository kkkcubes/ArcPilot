import { useEffect, useState } from "react";
import billsService from "../../../services/billsService";
import ServiceIcon from "../../common/service-icon/ServiceIcon";

function RecentPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPayments = async () => {
      try {
        setLoading(true);

        const data = await billsService.getAll();

        const paidBills = data
          .filter((bill) => bill.status === "Paid")
          .sort(
            (a, b) =>
              new Date(b.dueDate) - new Date(a.dueDate)
          );

        setPayments(paidBills.slice(0, 3));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    // Initial load
    loadPayments();

    // Refresh after successful payment
    const handlePaymentCompleted = () => {
      loadPayments();
    };

    window.addEventListener(
      "payment-completed",
      handlePaymentCompleted
    );

    return () => {
      window.removeEventListener(
        "payment-completed",
        handlePaymentCompleted
      );
    };
  }, []);

  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          Recent Payments
        </h2>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-2xl p-3 transition hover:bg-slate-50"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 animate-pulse rounded-full bg-slate-200" />

                <div>
                  <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
                  <div className="mt-2 h-3 w-20 animate-pulse rounded bg-slate-200" />
                </div>
              </div>

              <div>
                <div className="h-4 w-16 animate-pulse rounded bg-slate-200" />
                <div className="mt-2 h-5 w-14 animate-pulse rounded-full bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {payments.length === 0 ? (
            <div className="py-8 text-center">
              <div className="text-5xl">💸</div>

              <p className="mt-4 font-semibold text-slate-700">
                No Payments Yet
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Completed blockchain payments will appear here.
              </p>
            </div>
          ) : (
            payments.map((bill) => (
              <div
                key={bill.id}
                className="flex items-center justify-between rounded-2xl border border-transparent p-3 transition hover:border-indigo-100 hover:bg-slate-50"
              >
                <div className="flex items-center gap-4">
                  <ServiceIcon category={bill.category} />

                  <div>
                    <h3 className="font-semibold">
                      {bill.title}
                    </h3>

                    <p className="text-sm text-slate-500">
                      {new Date(bill.dueDate).toLocaleDateString(undefined, {
  month: "short",
  day: "numeric",
  year: "numeric",
})}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-bold">
                    {Number(bill.amount).toFixed(2)} USDC
                  </p>

                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
    ✓ Paid
</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default RecentPayments;