import { Plus } from "lucide-react";
import { motion } from "framer-motion";

import PageHeader from "../components/common/page/PageHeader";
import BillsSearch from "../components/bills/search/BillsSearch";
import BillsFilter from "../components/bills/filters/BillsFilter";
import BillsTable from "../components/bills/table/BillsTable";
import BillDialog from "../components/bills/dialog/BillDialog";
import ConfirmDialog from "../components/common/dialog/ConfirmDialog";
import PaymentSuccessModal from "../components/dashboard/payments/PaymentSuccessModal";

import useBills from "../hooks/useBills";

function Bills() {
  const {
    loading,

    filteredBills,

    search,
    setSearch,

    status,
    setStatus,

    priority,
    setPriority,

    dialogOpen,
    setDialogOpen,

    editingBill,

    addBill,
    startEdit,
    cancelEdit,

    deleteBill,
    payBill,

    deleteDialogOpen,
    confirmDelete,
    cancelDelete,

    showSuccessModal,
    paymentData,
    closeSuccessModal,
  } = useBills();

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      className="space-y-8"
    >
      <PageHeader
        title="Bills"
        subtitle="Manage your recurring and one-time bills"
      />

      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <BillsSearch
          value={search}
          onChange={setSearch}
        />

        <div className="flex flex-wrap items-center gap-3">
          <BillsFilter
            status={status}
            priority={priority}
            onStatusChange={setStatus}
            onPriorityChange={setPriority}
          />

          <button
            type="button"
            onClick={() => setDialogOpen(true)}
            className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 font-medium text-white transition hover:bg-indigo-700"
          >
            <Plus size={18} />
            Add Bill
          </button>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-20 animate-pulse rounded-2xl border border-slate-200 bg-white"
            />
          ))}
        </div>
      ) : (
        <BillsTable
          bills={filteredBills}
          onEdit={startEdit}
          onDelete={deleteBill}
          onPay={payBill}
        />
      )}

      <BillDialog
        open={dialogOpen}
        bill={editingBill}
        onClose={cancelEdit}
        onSubmit={addBill}
      />

      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete Bill"
        message="Are you sure you want to delete this bill? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

      <PaymentSuccessModal
        open={showSuccessModal}
        payment={paymentData}
        onClose={closeSuccessModal}
      />
    </motion.div>
  );
}

export default Bills;