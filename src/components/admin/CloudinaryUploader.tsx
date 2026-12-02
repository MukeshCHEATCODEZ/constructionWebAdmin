"use client";

import { useState, useRef } from "react";
import { UploadCloud, Trash2, CheckCircle2, AlertCircle } from "lucide-react";
import { getCloudinaryUrl } from "@/lib/cloudinary";

export interface UploadedImageMeta {
  public_id: string;
  width: number;
  height: number;
  alt: string;
}

interface CloudinaryUploaderProps {
  label: string;
  value: UploadedImageMeta | null;
  onChange: (img: UploadedImageMeta | null) => void;
}

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export function CloudinaryUploader({ label, value, onChange }: CloudinaryUploaderProps) {
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function uploadFile(file: File) {
    setError(null);

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Only JPG, PNG, and WebP images are allowed.");
      return;
    }
    if (file.size > MAX_SIZE_BYTES) {
      setError("Image must be 10 MB or smaller.");
      return;
    }

    try {
      setProgress(5);
      const signRes = await fetch("/api/cloudinary/sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileType: file.type, fileSize: file.size }),
      });

      const signData = (await signRes.json()) as {
        signature?: string;
        timestamp?: number;
        folder?: string;
        apiKey?: string;
        cloudName?: string;
        error?: string;
      };

      if (!signRes.ok || !signData.signature || !signData.cloudName || !signData.apiKey) {
        setError(signData.error || "Failed to authorize upload.");
        setProgress(null);
        return;
      }

      const formData = new FormData();
      formData.append("file", file);
      formData.append("api_key", signData.apiKey);
      formData.append("timestamp", String(signData.timestamp));
      formData.append("signature", signData.signature);
      if (signData.folder) formData.append("folder", signData.folder);

      const xhr = new XMLHttpRequest();
      xhr.open("POST", `https://api.cloudinary.com/v1_1/${signData.cloudName}/image/upload`);

      xhr.upload.onprogress = (evt) => {
        if (evt.lengthComputable) {
          setProgress(Math.round((evt.loaded / evt.total) * 100));
        }
      };

      xhr.onload = () => {
        setProgress(null);
        if (xhr.status >= 200 && xhr.status < 300) {
          const result = JSON.parse(xhr.responseText) as {
            public_id: string;
            width: number;
            height: number;
          };
          onChange({
            public_id: result.public_id,
            width: result.width,
            height: result.height,
            alt: value?.alt || file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
          });
        } else {
          setError("Cloudinary upload failed. Please try again.");
        }
      };

      xhr.onerror = () => {
        setProgress(null);
        setError("Network error during upload.");
      };

      xhr.send(formData);
    } catch {
      setProgress(null);
      setError("Upload failed.");
    }
  }

  async function handleDelete() {
    if (!value?.public_id) return;
    setDeleting(true);
    setError(null);

    try {
      if (!value.public_id.startsWith("http")) {
        await fetch("/api/cloudinary/delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ publicId: value.public_id }),
        });
      }
      onChange(null);
    } catch {
      setError("Failed to delete image.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm font-semibold text-[#111315]">{label}</p>

      {value ? (
        <div className="space-y-3">
          <div className="relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getCloudinaryUrl(value.public_id, { width: 800 })}
              alt={value.alt || "Uploaded preview"}
              className="h-44 w-full object-cover"
            />
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="absolute right-2 top-2 inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {deleting ? "Removing..." : "Remove"}
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Alt Text (Required for SEO & Accessibility) <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              required
              value={value.alt}
              onChange={(e) => onChange({ ...value, alt: e.target.value })}
              placeholder="e.g. Modern concrete home exterior in Austin"
              className="mt-1 min-h-[40px] w-full rounded-lg border border-slate-300 px-3 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>

          <p className="flex items-center gap-1.5 font-mono text-[11px] text-green-700">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {value.public_id} ({value.width}×{value.height})
          </p>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const file = e.dataTransfer.files?.[0];
            if (file) uploadFile(file);
          }}
          onClick={() => inputRef.current?.click()}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
            dragging
              ? "border-amber-500 bg-amber-50"
              : "border-slate-300 bg-slate-50 hover:border-amber-500"
          }`}
        >
          <UploadCloud className="h-8 w-8 text-amber-600" />
          <p className="mt-2 text-sm font-medium text-[#111315]">
            Drag & drop image here, or click to browse
          </p>
          <p className="mt-1 text-xs text-slate-500">JPG, PNG, or WebP · Max 10 MB</p>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) uploadFile(file);
            }}
          />
        </div>
      )}

      {progress !== null ? (
        <div className="space-y-1">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full bg-amber-500 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="font-mono text-xs text-slate-600">Uploading… {progress}%</p>
        </div>
      ) : null}

      {error ? (
        <p className="flex items-center gap-1.5 text-xs font-medium text-red-600">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
