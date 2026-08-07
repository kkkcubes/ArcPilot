const STORAGE_KEY = "arcpilot-bills";

export function loadBills(defaultBills) {
  try {
    const savedBills = localStorage.getItem(STORAGE_KEY);

    if (!savedBills) {
      return defaultBills;
    }

    return JSON.parse(savedBills);
  } catch (error) {
    console.error("Failed to load bills:", error);
    return defaultBills;
  }
}

export function saveBills(bills) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(bills)
    );
  } catch (error) {
    console.error("Failed to save bills:", error);
  }
}