import { create } from "zustand";

type BillingStore = {
  invoiceNumber: number;
  setInvoiceNumber: (n: number) => void;
};

export const useBillingStore = create<BillingStore>((set) => ({
  invoiceNumber: 1001,
  setInvoiceNumber: (n) => set({ invoiceNumber: n }),
}));