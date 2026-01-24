import { Fingerprint, X, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function FingerprintModal({ onClose, onSuccess }) {
  const [status, setStatus] = useState("idle"); 
  // idle | scanning | success | closing

  const startScan = () => {
    setStatus("scanning");

    // simulasi proses scan
    setTimeout(() => {
      setStatus("success");

      // tunggu user lihat sukses
      setTimeout(() => {
        setStatus("closing");

        setTimeout(() => {
          onSuccess({
            nama: "Siti Aminah",
            nik: "3204123409870001",
            noRM: "RM-2025-000123",
          });
          onClose();
        }, 400);
      }, 1000);
    }, 2500);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 999999,
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        animation: status === "closing" ? "fadeOut 0.4s forwards" : "fadeIn 0.3s",
      }}
    >
      <div
        style={{
          width: 700,
          height: 520,
          background: "white",
          borderRadius: 20,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          animation:
            status === "closing"
              ? "modalOut 0.4s forwards"
              : "modalIn 0.3s",
        }}
      >
        {/* CLOSE */}
        <button
          onClick={onClose}
          style={{ position: "absolute", top: 16, right: 16 }}
        >
          <X size={28} />
        </button>

        <h2 className="text-xl font-semibold mb-2 text-slate-800">
  Autentikasi Biometrik Pasien
</h2>
<span
  className={`text-xs px-3 py-1 rounded-full mb-4 ${
    status === "scanning"
      ? "bg-yellow-100 text-yellow-700"
      : status === "success"
      ? "bg-emerald-100 text-emerald-700"
      : "bg-slate-100 text-slate-600"
  }`}
>
  {status === "idle" && "Siap memindai"}
  {status === "scanning" && "Memindai sidik jari"}
  {status === "success" && "Berhasil terverifikasi"}
</span>
        {/* SCAN AREA */}
        <div
          style={{
            width: 260,
            height: 260,
            marginTop: 24,
            border: "4px solid #10b981",
            borderRadius: 16,
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* SCAN LINE ONLY WHEN SCANNING */}
          {status === "scanning" && (
            <div
              style={{
                position: "absolute",
                width: "100%",
                height: 4,
                background: "#34d399",
                animation: "scanLine 1.4s linear infinite",
              }}
            />
          )}

          {/* ICON STATE */}
          {status !== "success" ? (
            <Fingerprint size={90} color="#10b981" />
          ) : (
            <CheckCircle size={90} color="#22c55e" />
          )}
        </div>

        {/* STATUS TEXT */}
        <p style={{ marginTop: 16, color: "#6b7280" }}>
          {status === "idle" && "Tekan tombol untuk memulai scan"}
          {status === "scanning" && "Sedang memindai sidik jari..."}
          {status === "success" && "Sidik jari berhasil dikenali"}
        </p>

        {/* BUTTON */}
        {status === "idle" && (
          <button
            onClick={startScan}
            style={{
              marginTop: 28,
              padding: "12px 28px",
              background: "#10b981",
              color: "white",
              borderRadius: 10,
              fontWeight: 600,
            }}
          >
            Mulai Scan
          </button>
        )}
      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes scanLine {
          0% { top: 0; }
          50% { top: 90%; }
          100% { top: 0; }
        }

        @keyframes fadeIn {
          from { opacity: 0 }
          to { opacity: 1 }
        }

        @keyframes fadeOut {
          from { opacity: 1 }
          to { opacity: 0 }
        }

        @keyframes modalIn {
          from {
            transform: translateY(20px) scale(0.95);
            opacity: 0;
          }
          to {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
        }

        @keyframes modalOut {
          from {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
          to {
            transform: translateY(60px) scale(0.9);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
