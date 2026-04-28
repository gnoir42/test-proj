import { useState } from "react";

export default function Invoice() {

  const [dailyInvoices, setDailyInvoices] = useState(
    JSON.parse(
      localStorage.getItem("dailyInvoices")
    ) || []
  );

  const [form, setForm] = useState({
    customerName: "",
    cellNumber: "",
    kilos: "",
    serviceType: "Wash Only",
    detergentType: ""
  });

  // Handle inputs
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add customer to daily invoice queue
  const addInvoice = () => {

    if (!form.customerName || !form.kilos) return;

    const updated = [
      ...dailyInvoices,
      form
    ];

    setDailyInvoices(updated);

    // Save locally
    localStorage.setItem(
      "dailyInvoices",
      JSON.stringify(updated)
    );

    // Reset form
    setForm({
      customerName: "",
      cellNumber: "",
      kilos: "",
      serviceType: "Wash Only",
      detergentType: ""
    });

  };

  // Export CSV
  const exportCSV = () => {

    if (!dailyInvoices.length) return;

    const headers = [
      "Customer",
      "Cell",
      "Kilos",
      "Service",
      "Detergent"
    ];

    const rows = dailyInvoices.map(inv => [
      inv.customerName,
      inv.cellNumber,
      inv.kilos,
      inv.serviceType,
      inv.detergentType
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(r => r.join(","))
    ].join("\n");

    const blob = new Blob(
      [csvContent],
      {
        type: "text/csv"
      }
    );

    const link = document.createElement("a");

    link.href =
      URL.createObjectURL(blob);

    link.download =
      `daily_invoices_${
      new Date()
      .toISOString()
      .split("T")[0]
      }.csv`;

    link.click();
  };

  // End of day closeout
  const closeDay = () => {

    exportCSV();

    setDailyInvoices([]);

    localStorage.removeItem(
      "dailyInvoices"
    );

    alert(
      "Day closed and CSV exported."
    );
  };

  return (
    <div>

      <h3>
        New Laundry Invoice
      </h3>

      <input
        name="customerName"
        placeholder="Customer Name"
        value={form.customerName}
        onChange={handleChange}
      />

      <input
        name="cellNumber"
        placeholder="Cell Number"
        value={form.cellNumber}
        onChange={handleChange}
      />

      <input
        name="kilos"
        type="number"
        placeholder="Kg"
        value={form.kilos}
        onChange={handleChange}
      />

      <select
        name="serviceType"
        value={form.serviceType}
        onChange={handleChange}
      >
        <option>
          Wash Only
        </option>

        <option>
          Wash + Dry
        </option>

        <option>
          Wash + Fold
        </option>

        <option>
          Premium Full Service
        </option>

      </select>

      <input
        name="detergentType"
        placeholder="Detergent Type"
        value={form.detergentType}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={addInvoice}>
        + Add Customer
      </button>

      <button onClick={exportCSV}>
        Export CSV
      </button>

      <button onClick={closeDay}>
        End Of Day
      </button>

      <hr />

      <h4>
        Invoice List
      </h4>

      {dailyInvoices.length === 0 ? (

        <p>No entries yet</p>

      ) : (

        dailyInvoices.map(
          (inv, index) => (
            <div
              key={index}
              style={{
                border:
                  "1px solid #ccc",
                padding:"10px",
                marginBottom:"10px"
              }}
            >

              <p>
                <b>Name:</b>
                {" "}
                {inv.customerName}
              </p>

              <p>
                <b>Phone:</b>
                {" "}
                {inv.cellNumber}
              </p>

              <p>
                <b>Kg:</b>
                {" "}
                {inv.kilos}
              </p>

              <p>
                <b>Service:</b>
                {" "}
                {inv.serviceType}
              </p>

              <p>
                <b>Detergent:</b>
                {" "}
                {inv.detergentType}
              </p>

            </div>
          )
        )

      )}

    </div>
  );
}