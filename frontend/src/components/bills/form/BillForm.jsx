import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const billSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters"),

  amount: z
    .number({
      required_error: "Amount is required",
    })
    .positive("Amount must be greater than zero"),

  recipientWallet: z
    .string()
    .min(42, "Recipient wallet must be a valid EVM address")
    .max(42, "Recipient wallet must be a valid EVM address"),

  dueDate: z
    .string()
    .min(1, "Due date is required"),

  priority: z.enum([
    "High",
    "Medium",
    "Low",
  ]),

  recurring: z.boolean(),
});

const EMPTY_FORM = {
  title: "",
  amount: 0,
  recipientWallet: "",
  dueDate: "",
  priority: "Medium",
  recurring: false,
};

function BillForm({
  defaultValues = EMPTY_FORM,
  onSubmit,
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(billSchema),
    defaultValues,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const submitHandler = (data) => {
    onSubmit?.({
      ...data,
      amount: Number(data.amount),
    });

    reset(EMPTY_FORM);
  };

  return (
    <form
      onSubmit={handleSubmit(submitHandler)}
      className="space-y-6"
    >
      {/* Bill Name */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Bill Name
        </label>

        <input
          {...register("title")}
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          placeholder="Internet Provider"
        />

        {errors.title && (
          <p className="mt-2 text-sm text-red-600">
            {errors.title.message}
          </p>
        )}
      </div>

      {/* Amount */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Amount
        </label>

        <input
          type="number"
          step="0.01"
          {...register("amount", {
            valueAsNumber: true,
          })}
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />

        {errors.amount && (
          <p className="mt-2 text-sm text-red-600">
            {errors.amount.message}
          </p>
        )}
      </div>

      {/* Recipient Wallet */}
<div>
  <label className="mb-2 block text-sm font-medium text-slate-700">
    Recipient Wallet (USDC)
  </label>

  <input
    {...register("recipientWallet")}
    placeholder="0x..."
    className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
  />

  {errors.recipientWallet && (
    <p className="mt-2 text-sm text-red-600">
      {errors.recipientWallet.message}
    </p>
  )}
</div>

      {/* Due Date */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Due Date
        </label>

        <input
          type="date"
          {...register("dueDate")}
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />

        {errors.dueDate && (
          <p className="mt-2 text-sm text-red-600">
            {errors.dueDate.message}
          </p>
        )}
      </div>

      {/* Priority */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Priority
        </label>

        <select
          {...register("priority")}
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        >
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      {/* Recurring */}
      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          {...register("recurring")}
        />

        <span className="text-sm text-slate-700">
          Recurring Bill
        </span>
      </label>

      {/* Submit */}
      <button
        type="submit"
        className="w-full rounded-2xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700"
      >
        {defaultValues?.id ? "Update Bill" : "Save Bill"}
      </button>
    </form>
  );
}

export default BillForm;