import { useEffect, useState } from "react";
import billsService from "../../../services/billsService";
import ServiceIcon from "../../common/service-icon/ServiceIcon";

function UpcomingBills() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBills = async () => {
      try {
        setLoading(true);

        const data = await billsService.getAll();

        const pendingBills = data
          .filter((bill) => bill.status === "Pending")
          .sort(
            (a, b) =>
              new Date(a.dueDate) - new Date(b.dueDate)
          );

        setBills(pendingBills);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    // Initial load
    loadBills();

    // Refresh after successful payment
    const handlePaymentCompleted = () => {
      loadBills();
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
          Upcoming Bills
        </h2>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-2xl p-3"
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 animate-pulse rounded-full bg-slate-200" />

                <div>
                  <div className="h-4 w-32 animate-pulse rounded bg-slate-200" />
                  <div className="mt-2 h-3 w-24 animate-pulse rounded bg-slate-200" />
                </div>
              </div>

              <div>
                <div className="h-4 w-16 animate-pulse rounded bg-slate-200" />
                <div className="mt-2 h-5 w-14 animate-pulse rounded-full bg-slate-200" />
              </div>
            </div>
          ))}
        </div>
      ) : bills.length === 0 ? (
        <div className="py-8 text-center">
          <div className="text-5xl">🎉</div>

          <p className="mt-4 font-semibold text-slate-700">
            All Caught Up!
          </p>

          <p className="mt-2 text-sm text-slate-500">
            You don't have any pending bills.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {bills.map((bill) => (
            <div
              key={bill.id}
              className="flex items-center justify-between rounded-2xl p-3 transition hover:bg-slate-50"
            >
              <div className="flex items-center gap-4">
                <ServiceIcon category={bill.category} />

                <div>
                  <h3 className="font-semibold">
                    {bill.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    Due {new Date(bill.dueDate).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold">
                  {Number(bill.amount).toFixed(2)} USDC
                </p>

                <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
                  {bill.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UpcomingBills;