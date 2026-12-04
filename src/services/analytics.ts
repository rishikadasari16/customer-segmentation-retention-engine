import { z } from "zod";
import { customerSchema, segmentSchema, retentionSchema } from "@/types/analytics";
import type { Customer, Segment, Cohort } from "@/types/analytics";

const configuredUrl = z.url().safeParse(import.meta.env["VITE_API_BASE_URL"]);
const baseUrl = configuredUrl.success ? configuredUrl.data : "http://localhost:8000";
export function isExcelFile(name: string): boolean {
  return /\.(xlsx|xls)$/iu.test(name);
}
async function request(path: string, options?: RequestInit): Promise<Response> {
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) {
    throw new Error(`The analytics service returned ${String(response.status)}. Please try again.`);
  }
  return response;
}
export async function checkHealth(): Promise<void> {
  await request("/api/health");
}
export async function analyzeFile(file: File): Promise<void> {
  if (!isExcelFile(file.name)) {
    throw new Error("Please select an .xlsx or .xls workbook.");
  }
  const body = new FormData();
  body.append("file", file);
  await request("/api/analyze", { method: "POST", body });
}
export async function getCustomers(): Promise<Array<Customer>> {
  return z.array(customerSchema).parse(await (await request("/api/customers")).json());
}
export async function getSegments(): Promise<Array<Segment>> {
  return z.array(segmentSchema).parse(await (await request("/api/segments")).json());
}
export async function getRetention(): Promise<Array<Cohort>> {
  return z.array(retentionSchema).parse(await (await request("/api/retention")).json());
}
export async function getAtRisk(): Promise<Array<Customer>> {
  return z.array(customerSchema).parse(await (await request("/api/at-risk")).json());
}
export async function exportAtRisk(): Promise<Blob> {
  return (await request("/api/export/at-risk")).blob();
}
export function downloadFile(contents: Blob, filename: string): void {
  const url = URL.createObjectURL(contents);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
export function exportCustomers(rows: Array<Customer>): void {
  const header = "Customer ID,Name,Segment,Total spend,Frequency,Recency,Risk level";
  const lines = rows.map((row) =>
    [
      row.id,
      row.name,
      row.segment,
      String(row.spend),
      String(row.frequency),
      String(row.recency),
      row.risk,
    ]
      .map((value) => `"${value.replaceAll('"', '""')}"`)
      .join(","),
  );
  downloadFile(
    new Blob([[header, ...lines].join("\n")], { type: "text/csv;charset=utf-8" }),
    "demo-customers.csv",
  );
}
