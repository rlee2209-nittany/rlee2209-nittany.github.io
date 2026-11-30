# Adding a new report

The site is plain HTML. There is no build step and nothing to install.

## Folder layout

```
portfolio-site/
  index.html          page layout (rarely needs editing)
  content.js          ALL your reports live here, so this is the file you edit
  reports/equity/     put equity research PDFs here
  reports/fx/         put FX outlook PDFs here
```

## Add an equity research report

1. Save the PDF as `reports/equity/YYYY-MM-ticker.pdf`, for example `reports/equity/2026-12-nvda.pdf`.
2. Open `content.js` and copy the example block under `equity:`.
3. Fill in date, company, ticker, rating, price, target, title, summary and `file`.
4. Save the file. The list sorts newest first on its own.

## Add an FX outlook

Same steps, using `reports/fx/` and the example block under `fx:`.
`view` is Bullish, Bearish or Neutral on the first currency in the pair.

## Tips

- Leave a field as `""` to hide it. With no `file`, the entry shows "Report coming soon".
- Use `outcome` later to record how a call played out, e.g. "Hit target in 4 months".
- Commas: each block `{ ... }` is separated from the next by a comma.
- To preview, double-click `index.html` to open it in your browser.
- To add LinkedIn, uncomment the LinkedIn line in `index.html` and put in your URL.
