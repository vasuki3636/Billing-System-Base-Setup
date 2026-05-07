"use client";

import { useState } from "react";

type Item = {
    name: string;
    qty: number;
    price: number;
    total: number;
};

export default function InvoiceForm() {
    const [customer, setCustomer] = useState("");

    const [name, setName] = useState("");
    const [qty, setQty] = useState("");
    const [price, setPrice] = useState("");

    const [items, setItems] = useState<Item[]>([]);

    const toNumber = (value: string) => {
        const cleaned = value.trim();
        if (cleaned === "") return 0;

        const num = Number(cleaned);
        return Number.isNaN(num) ? 0 : num;
    };

    // Add item
    const addItem = () => {
        const q = toNumber(qty);
        const p = toNumber(price);

        if (!name.trim()) {
            alert("Enter item name");
            return;
        }

        if (q <= 0 || p <= 0) {
            alert("Enter valid quantity and price");
            return;
        }

        const newItem = {
            name,
            qty: q,
            price: p,
            total: q * p,
        };

        setItems([...items, newItem]);

        setName("");
        setQty("");
        setPrice("");
    };

    // Grand total
    const grandTotal = items.reduce(
        (sum, i) => sum + (i.total || 0),
        0
    );

    return (
        <div className="p-6 border rounded space-y-4 max-w-md">

            <h2 className="text-xl font-bold">
                Invoice System
            </h2>

            {/* Customer */}
            <input
                placeholder="Customer Name"
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                className="border p-2 w-full"
            />

            {/* Item Name */}
            <input
                placeholder="Item Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border p-2 w-full"
            />

            {/* Quantity */}
            <input
                type="text"
                inputMode="numeric"
                placeholder="Quantity"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="border p-2 w-full"
            />

            {/* Price */}
            <input
                type="text"
                inputMode="numeric"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="border p-2 w-full"
            />

            {/* Add button */}
            <button
                onClick={addItem}
                className="bg-black text-white px-4 py-2 w-full"
            >
                Add Item
            </button>

            {/* Items list */}
            <div className="space-y-2 pt-4">
                <h3 className="font-semibold">
                    Items ({items.length})
                </h3>

                {items.map((i, index) => (
                    <div
                        key={index}
                        className="border p-2 text-sm"
                    >
                        <p className="font-medium">
                            {i.name}
                        </p>

                        <p>
                            Qty: {i.qty} × ₹{i.price}
                        </p>

                        <p className="font-semibold">
                            Total: ₹{i.total}
                        </p>
                    </div>
                ))}
            </div>

            {/* Grand Total */}
            <div className="pt-4 border-t">
                <p className="text-lg font-bold">
                    Grand Total: ₹{grandTotal}
                </p>

                {customer && (
                    <p className="text-sm text-gray-600">
                        Invoice for: {customer}
                    </p>
                )}
            </div>

        </div>
    );
}