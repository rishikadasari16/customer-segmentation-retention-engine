import { useState } from "react";
import type { ReactElement } from "react";
import { Upload, FileSpreadsheet, LoaderCircle, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { analyzeFile, checkHealth, isExcelFile } from "@/services/analytics";

export function UploadDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}): ReactElement {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [message, setMessage] = useState("");
  function selectFile(selected: File | undefined): void {
    setStatus("idle");
    if (selected === undefined) {
      return;
    }
    if (!isExcelFile(selected.name)) {
      setMessage("Only .xlsx and .xls workbooks are accepted.");
      setStatus("error");
      setFile(null);
      return;
    }
    setFile(selected);
  }
  async function analyze(): Promise<void> {
    if (file === null) {
      return;
    }
    setStatus("loading");
    try {
      await checkHealth();
      await analyzeFile(file);
      setStatus("success");
      setMessage(
        "Your workbook was accepted by the analytics service. This preview still shows demo data; result display requires the backend response contract.",
      );
    } catch {
      setStatus("error");
      setMessage(
        "Could not connect to the analytics service. Your workbook has not been analyzed. Demo data is unchanged.",
      );
    }
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Upload customer data</DialogTitle>
          <DialogDescription>
            Connect your transaction workbook to your analytics service.
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="text-primary">1. Select workbook</span>
          <span>—</span>
          <span>2. Analyze</span>
          <span>—</span>
          <span>3. Review results</span>
        </div>
        <div
          className="upload-zone"
          onDragOver={(event) => {
            event.preventDefault();
          }}
          onDrop={(event) => {
            event.preventDefault();
            selectFile(event.dataTransfer.files[0]);
          }}
        >
          <FileSpreadsheet className="mx-auto mb-4 size-9 text-primary" />
          <p className="text-sm">{file?.name ?? "Drop your Excel workbook here"}</p>
          <p className="mt-2 text-xs text-muted-foreground">.xlsx or .xls</p>
          <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-md border border-border px-4 py-2 text-xs hover:bg-accent">
            <Upload className="size-3.5" />
            Browse files
            <input
              aria-label="Excel workbook"
              type="file"
              accept=".xlsx,.xls"
              className="sr-only"
              onChange={(event) => {
                selectFile(event.target.files?.[0]);
              }}
            />
          </label>
        </div>
        <p className="text-xs leading-5 text-muted-foreground">
          No workbook is processed in this preview. Analysis is performed only by your connected
          Python service, never with fabricated results.
        </p>
        {status === "error" || status === "success" ? (
          <div
            role="status"
            className={`flex items-start gap-2 rounded-md bg-muted p-3 text-xs leading-5 ${status === "error" ? "text-destructive" : "text-positive"}`}
          >
            {status === "error" ? (
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
            ) : (
              <Check className="mt-0.5 size-4 shrink-0" />
            )}
            {message}
          </div>
        ) : null}
        <Button
          disabled={file === null || status === "loading"}
          onClick={() => {
            void analyze();
          }}
        >
          {status === "loading" ? <LoaderCircle className="animate-spin" /> : <Upload />}
          {status === "loading" ? "Connecting to service…" : "Upload & analyze"}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
