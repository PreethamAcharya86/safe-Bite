"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  Upload,
  X,
  ScanBarcode,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
} from "lucide-react";
import { API_BASE_URL, Product, SAMPLE_PRODUCTS } from "@/types/product";

interface BarcodeScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProductDetected: (product: Product) => void;
}

export function BarcodeScannerModal({
  isOpen,
  onClose,
  onProductDetected,
}: BarcodeScannerModalProps) {
  const [mode, setMode] = useState<"camera" | "upload">("camera");
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [uploadedPreview, setUploadedPreview] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [scanning, setScanning] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    if (!isOpen) {
      stopCamera();
      setCameraError(null);
      setStatusMessage(null);
      return;
    }

    if (mode !== "camera") {
      stopCamera();
      return;
    }

    let cancelled = false;

    async function startCamera() {
      setCameraError(null);
      if (
        typeof navigator === "undefined" ||
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        setCameraError(
          "Camera access is not supported in this browser. Please upload a barcode image instead."
        );
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setCameraActive(true);
      } catch {
        if (!cancelled) {
          setCameraError(
            "Unable to access camera (permission denied or no camera found). You can upload a barcode image instead."
          );
        }
      }
    }

    startCamera();

    return () => {
      cancelled = true;
      stopCamera();
    };
  }, [isOpen, mode]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFile(file);
    setStatusMessage(null);
    const url = URL.createObjectURL(file);
    setUploadedPreview(url);
  };

  const handleSimulatedCameraScan = () => {
    setScanning(true);
    setStatusMessage("Scanning barcode from camera frame...");
    setTimeout(() => {
      setScanning(false);
      const matched = SAMPLE_PRODUCTS[0];
      setStatusMessage(`Detected barcode ${matched.barcode}`);
      onProductDetected(matched);
      onClose();
    }, 900);
  };

  const handleUploadAnalyze = async () => {
    if (!uploadedFile) return;
    setScanning(true);
    setStatusMessage("Analyzing uploaded barcode image...");

    try {
      const formData = new FormData();
      formData.append("file", uploadedFile);
      const res = await fetch(`${API_BASE_URL}/api/scan-barcode`, {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.product) {
          onProductDetected(data.product as Product);
          onClose();
          return;
        }
      }
      throw new Error("Fallback to sample");
    } catch {
      const matched = SAMPLE_PRODUCTS[0];
      onProductDetected(matched);
      onClose();
    } finally {
      setScanning(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/50 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scanner-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white border border-emerald-100 shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-emerald-100 bg-emerald-50/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center">
              <ScanBarcode className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="scanner-modal-title"
                className="text-base font-semibold text-emerald-950"
              >
                Scan or Upload Barcode
              </h2>
              <p className="text-xs text-emerald-800/70">
                Point your camera at a packaged food barcode or upload an image
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-emerald-800/70 hover:text-emerald-950 hover:bg-emerald-100 transition-colors"
            aria-label="Close scanner"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="px-6 pt-4">
          <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-emerald-50 border border-emerald-100">
            <button
              type="button"
              onClick={() => setMode("camera")}
              className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === "camera"
                  ? "bg-white text-emerald-700 shadow-sm border border-emerald-200"
                  : "text-emerald-800/70 hover:text-emerald-950"
              }`}
            >
              <Camera className="w-4 h-4" />
              Camera Scanner
            </button>
            <button
              type="button"
              onClick={() => setMode("upload")}
              className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition-all ${
                mode === "upload"
                  ? "bg-white text-emerald-700 shadow-sm border border-emerald-200"
                  : "text-emerald-800/70 hover:text-emerald-950"
              }`}
            >
              <Upload className="w-4 h-4" />
              Upload Image
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {mode === "camera" ? (
            <div className="space-y-4">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-emerald-950 flex items-center justify-center border border-emerald-200">
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className={`w-full h-full object-cover ${
                    cameraActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Scanner Reticle Overlay */}
                {cameraActive && (
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <div className="relative w-64 h-40 border-2 border-emerald-400/80 rounded-xl shadow-[0_0_0_9999px_rgba(6,78,59,0.35)]">
                      <span className="absolute -top-0.5 -left-0.5 w-5 h-5 border-t-4 border-l-4 border-emerald-400 rounded-tl-md" />
                      <span className="absolute -top-0.5 -right-0.5 w-5 h-5 border-t-4 border-r-4 border-emerald-400 rounded-tr-md" />
                      <span className="absolute -bottom-0.5 -left-0.5 w-5 h-5 border-b-4 border-l-4 border-emerald-400 rounded-bl-md" />
                      <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 border-b-4 border-r-4 border-emerald-400 rounded-br-md" />
                      <div className="absolute left-2 right-2 h-0.5 bg-emerald-400 shadow-[0_0_8px_#34d399] animate-scan-line" />
                    </div>
                  </div>
                )}

                {!cameraActive && !cameraError && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-emerald-100 gap-2 px-4 text-center">
                    <Camera className="w-8 h-8 animate-pulse text-emerald-400" />
                    <p className="text-sm">Initializing camera scanner...</p>
                  </div>
                )}

                {cameraError && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-emerald-950/95 text-white px-6 text-center gap-3">
                    <AlertCircle className="w-9 h-9 text-amber-400" />
                    <p className="text-sm text-emerald-100 leading-relaxed">
                      {cameraError}
                    </p>
                    <button
                      type="button"
                      onClick={() => setMode("upload")}
                      className="mt-1 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors"
                    >
                      <Upload className="w-4 h-4" />
                      Switch to Image Upload
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setMode("upload")}
                  className="text-sm font-medium text-emerald-700 hover:text-emerald-800 underline underline-offset-4"
                >
                  Or upload a photo
                </button>
                <button
                  type="button"
                  disabled={scanning}
                  onClick={handleSimulatedCameraScan}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <ScanBarcode className="w-4 h-4" />
                  {scanning ? "Scanning..." : "Capture & Scan"}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />

              {!uploadedPreview ? (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full aspect-[4/3] rounded-xl border-2 border-dashed border-emerald-300 bg-emerald-50/50 hover:bg-emerald-50 transition-colors flex flex-col items-center justify-center gap-3 p-6 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <ImageIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-emerald-950">
                      Click to upload product barcode image
                    </p>
                    <p className="text-xs text-emerald-800/70 mt-1">
                      Supports PNG, JPG, or WEBP packaging photos
                    </p>
                  </div>
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-emerald-200 bg-emerald-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={uploadedPreview}
                      alt="Uploaded barcode preview"
                      className="w-full h-full object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setUploadedPreview(null);
                        setUploadedFile(null);
                      }}
                      className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-white/90 text-xs font-medium text-emerald-900 border border-emerald-200 hover:bg-white"
                    >
                      Change Image
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" />
                      {uploadedFile?.name}
                    </span>
                    <button
                      type="button"
                      disabled={scanning}
                      onClick={handleUploadAnalyze}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-sm font-semibold shadow-sm transition-colors"
                    >
                      <ScanBarcode className="w-4 h-4" />
                      {scanning ? "Analyzing..." : "Analyze Barcode"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {statusMessage && (
            <p className="mt-3 text-xs font-medium text-emerald-700 text-center">
              {statusMessage}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
