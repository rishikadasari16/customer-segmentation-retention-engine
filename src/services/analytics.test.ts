import { describe, expect, it } from "vitest";
import { isExcelFile } from "@/services/analytics";

describe("Workbook upload validation", () => {
  it("accepts .xlsx workbooks", () => {
    expect(isExcelFile("customers.xlsx")).toBe(true);
  });
  it("accepts .xls workbooks", () => {
    expect(isExcelFile("customers.xls")).toBe(true);
  });
  it("rejects non-Excel files", () => {
    expect(isExcelFile("customers.csv")).toBe(false);
    expect(isExcelFile("customers.xlsx.exe")).toBe(false);
  });
});
