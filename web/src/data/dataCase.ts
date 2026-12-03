/**
 * Verified aggregate numbers from site/assets/cases/data-helper-case.json
 * (checked 2026-11-14 against public repository example results).
 */
export const DATA_CASE = {
  checkedAt: "2026-11-14",
  before: {
    rows: 1067371,
    columnCount: 8,
    qualityScore: 83.4,
    findings: 15,
    missingCells: 247389,
    duplicateRows: 34335,
    duplicatePct: 3.22,
    duplicatePenalty: 1.6,
  },
  after: {
    rows: 805549,
    columnCount: 7,
    qualityScore: 77.5,
    findings: 11,
    missingCells: 0,
    duplicateRows: 314891,
    duplicatePct: 39.09,
    duplicatePenalty: 15,
  },
  sql: `SELECT
  "InvoiceNo",
  CAST(CAST("CustomerID" AS BIGINT) AS VARCHAR) AS "CustomerID",
  "InvoiceDate", "Quantity", "Price", "Country",
  ROUND("Quantity" * "Price", 2) AS "Amount"
FROM ds1
WHERE "CustomerID" IS NOT NULL
  AND "Quantity" > 0
  AND "InvoiceNo" NOT LIKE 'C%'
  AND "Price" > 0;`,
  columns: [
    { name: "InvoiceNo", status: "kept" as const },
    { name: "StockCode", status: "removed" as const },
    { name: "Description", status: "removed" as const },
    { name: "Quantity", status: "kept" as const },
    { name: "InvoiceDate", status: "kept" as const },
    { name: "Price", status: "kept" as const },
    { name: "CustomerID", status: "kept" as const },
    { name: "Country", status: "kept" as const },
    { name: "+ Amount", status: "added" as const },
  ],
  sources: [
    { label: "聚合事实 JSON", href: "assets/cases/data-helper-case.json" },
    { label: "UCI 数据页", href: "https://archive.ics.uci.edu/dataset/502/online+retail+ii" },
    { label: "复现脚本", href: "https://github.com/tendernessnick/data-helper/blob/master/scripts/run_ecommerce_analysis.py" },
    { label: "输入元信息", href: "https://github.com/tendernessnick/data-helper/blob/master/examples/ecommerce/results/00_upload_meta.json" },
    { label: "原始体检 JSON", href: "https://github.com/tendernessnick/data-helper/blob/master/examples/ecommerce/results/01_health_check_raw.json" },
    { label: "筛选后体检 JSON", href: "https://github.com/tendernessnick/data-helper/blob/master/examples/ecommerce/results/02_health_check_clean.json" },
  ],
} as const;
