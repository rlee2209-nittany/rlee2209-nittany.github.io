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
      company: "Western Digital Corp. · Initiation of coverage",
      ticker: "WDC",
      rating: "Bench",
      price: "$119.83",        // reference price at publication
      target: "$134.05",       // 12-month price target
      title: "Pure-play HDD leader levered to AI storage demand",
      summary: "Post-SanDisk separation, WDC is a focused HDD business with ~88% of revenue from Cloud. Target from comparable-company EV/EBITDA; we would build a position nearer ~$110. Co-authored with Brandon Nugra and Nicholas Zakrzewski.",
      outcome: "Stock up 162% from the ~$110 target entry (as of Nov 2026)",
      file: "reports/equity/2025-10-wdc-initiation.pdf"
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
