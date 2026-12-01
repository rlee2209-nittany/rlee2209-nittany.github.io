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
      date: "2025-10-02",
      company: "Western Digital Corp.",
      ticker: "WDC",
      rating: "",
      price: "",
      target: "",
      title: "Initiation of Coverage",
      summary: "",
      outcome: "",
      file: "reports/equity/2025-10-wdc-initiation-v2.pdf"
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
