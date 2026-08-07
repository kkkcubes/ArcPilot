import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import billsService from "../services/billsService";
import { sendPayment } from "../services/paymentService";

 export default function useBills() {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBill, setEditingBill] = useState(null);

  const [deleteBillId, setDeleteBillId] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
const [paymentData, setPaymentData] = useState(null);

 const refreshBills = async () => {
  try {
    setLoading(true);

    const data = await billsService.getAll();

    setBills(data);
  } catch (error) {
    console.error("Failed to refresh bills:", error);
    toast.error("Failed to refresh bills");
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  refreshBills();
}, []);

  const filteredBills = useMemo(() => {
    return bills.filter((bill) => {
      const matchesSearch = bill.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || bill.status === status;

      const matchesPriority =
        priority === "All" || bill.priority === priority;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPriority
      );
    });
  }, [bills, search, status, priority]);

  const addBill = async (billData) => {
    try {
      if (editingBill) {
        const updatedBill = await billsService.update(
          editingBill.id,
          {
            ...editingBill,
            ...billData,
          }
        );

        setBills((previousBills) =>
          previousBills.map((bill) =>
            bill.id === updatedBill.id
              ? updatedBill
              : bill
          )
        );

        toast.success("Bill updated successfully");
      } else {
        const newBill = await billsService.create({
          id: crypto.randomUUID(),
          status: "Pending",
          category: "Other",
          ...billData,
        });

        setBills((previousBills) => [
          newBill,
          ...previousBills,
        ]);

        toast.success("Bill added successfully");
      }

      setEditingBill(null);
      setDialogOpen(false);
    } catch (error) {
      console.error(error);
      toast.error("Failed to save bill");
    }
  };

  const startEdit = (bill) => {
    setEditingBill(bill);
    setDialogOpen(true);
  };

  const cancelEdit = () => {
    setEditingBill(null);
    setDialogOpen(false);
  };

  const deleteBill = (id) => {
    setDeleteBillId(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    try {
      await billsService.delete(deleteBillId);

      setBills((previousBills) =>
        previousBills.filter(
          (bill) => bill.id !== deleteBillId
        )
      );

      toast.success("Bill deleted successfully");
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete bill");
    }

    setDeleteBillId(null);
    setDeleteDialogOpen(false);
  };

  const cancelDelete = () => {
    setDeleteBillId(null);
    setDeleteDialogOpen(false);
  };

  const payBill = async (bill) => {
  try {
    toast.loading("Sending USDC...", {
      id: "payment",
    });

    const result = await sendPayment({
      userId: bill.userId,
      billTitle: bill.title,
      amount: bill.amount,
      recipientWallet: bill.recipientWallet,
    });

    // Payment failed
    if (result.error) {
  toast.dismiss("payment");

  toast.error(result.error, {
    id: "payment",
  });

  return {
    success: false,
    error: result.error,
  };
}

    // Update bill status
    const updatedBill = await billsService.update(
      bill.id,
      {
        ...bill,
        status: "Paid",
      }
    );

    setBills((previousBills) =>
      previousBills.map((currentBill) =>
        currentBill.id === updatedBill.id
          ? updatedBill
          : currentBill
      )
    );

    toast.dismiss("payment");

// Save complete payment information for the success modal
setPaymentData({
  ...result,

  billTitle: bill.title,
  amount: bill.amount,
  recipientWallet: bill.recipientWallet,

  // Use backend asset if available, otherwise default to USDC
  asset: result.asset ?? "USDC",
});

// Open success modal
setShowSuccessModal(true);

// Notify the entire application that a payment completed
window.dispatchEvent(new Event("payment-completed"));


return {
  success: true,
  payment: result,
};
  } catch (error) {
    console.error(error);

    toast.dismiss("payment");

toast.error("Payment failed", {
  id: "payment",
});

    return {
      success: false,
      error: "Payment failed",
    };
  }
};

const closeSuccessModal = async () => {
  await refreshBills();

  setShowSuccessModal(false);
  setPaymentData(null);
};

return {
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

  refreshBills,
};

}
