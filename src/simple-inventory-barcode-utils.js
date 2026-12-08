export function getItemBarcodes(item) {
  const values = [item?.barcodes, item?.barcode, item?.barcode_id];
  const barcodes = [];

  for (const value of values) {
    const entries = Array.isArray(value) ? value : [value];
    for (const entry of entries) {
      if (typeof entry === "string") {
        barcodes.push(...entry.split(",").map(barcode => barcode.trim()).filter(Boolean));
      } else if (entry && typeof entry === "object") {
        const code = typeof entry.code === "string" ? entry.code.trim() : "";
        if (code) barcodes.push(code);
      } else if (entry !== undefined && entry !== null && entry !== "") {
        barcodes.push(String(entry));
      }
    }
  }

  return [...new Set(barcodes)];
}
