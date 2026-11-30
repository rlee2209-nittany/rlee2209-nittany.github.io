/*
  ============================================================
  YOUR PORTFOLIO CONTENT. This is the only file you need to edit.
  ============================================================

  To add a new piece:
    1. Put the PDF in reports/equity/ or reports/fx/
    2. Copy one of the example blocks below, paste it at the TOP
       of the right list, and fill in the fields.
    3. Save. Newest items show first automatically (sorted by date).

  Leave a field as "" if it doesn't apply; it will simply be hidden.
  Dates use YYYY-MM-DD.
*/

window.PORTFOLIO = {

  // ---------- Equity research ----------
  // rating: "Buy", "Hold", "Sell" (or "Long" / "Short")
  equity: [
    {
      date: "2025-10-15",
      company: "Western Digital",
      ticker: "WDC",
      rating: "Buy",
      price: "$110.00",        // price when you published
      target: "",              // your price target, e.g. "$145.00"
      title: "Data center capex drives the next storage upcycle",
      summary: "Pitched in the Nittany Lion Fund Stock Pitch Competition. Ties U.S. data center capex to storage demand and benchmarks WDC against peers.",
      outcome: "Stock up 162% since pitch (as of Nov 2026)",
      file: ""                 // e.g. "reports/equity/2025-10-wdc.pdf"
    }
    /* EXAMPLE, copy this:
    ,{
      date: "2026-12-01",
      company: "Company Name",
      ticker: "TICK",
      rating: "Buy",
      price: "$00.00",
      target: "$00.00",
      title: "One-line thesis",
      summary: "Two sentences on the thesis and key drivers.",
      outcome: "",
      file: "reports/equity/2026-12-tick.pdf"
    }
    */
  ],

  // ---------- FX outlooks ----------
  // view: "Bullish", "Bearish" or "Neutral" on the FIRST currency in the pair
  fx: [
    /* EXAMPLE, copy this (remove the comment markers):
    {
      date: "2026-12-01",
      pair: "EUR/USD",
      view: "Bearish",
      horizon: "3 months",
      level: "1.0850",         // spot when you published
      target: "1.0600",
      title: "Policy divergence favours the dollar into Q1",
      summary: "Two sentences on rate differentials, growth and positioning.",
      outcome: "",
      file: "reports/fx/2026-12-eurusd.pdf"
    }
    */
  ]
};
