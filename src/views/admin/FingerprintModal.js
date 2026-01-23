import { Fingerprint, X } from "lucide-react";

export default function FingerprintModal({ onClose, onSuccess }) {
  const handleSuccess = () => {
    setTimeout(() => {
      onSuccess({
        nama: "Siti Aminah",
        nik: "3204123409870001",
        ttl: "Garut, 12 Mei 1995",
        alamat: "Jl. Raya Puskesmas No. 12",
        noRM: "RM-2025-000123",
      });
    }, 1500);
  };

  return (
    <>
      {/* OVERLAY FULLSCREEN */}
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70">

        {/* MODAL BOX */}
        <div className="relative bg-white w-[600px] h-[520px] rounded-2xl shadow-2xl flex flex-col items-center justify-center">

          {/* CLOSE */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
          >
            <X size={26} />
          </button>

          <h2 className="text-xl font-semibold mb-6">
            Scan Sidik Jari Pasien
          </h2>

          {/* SCAN AREA */}
          <div className="relative w-64 h-64 border-4 border-emerald-500 rounded-xl flex items-center justify-center overflow-hidden">

            {/* SCAN LINE */}
            <div className="absolute w-full h-1 bg-emerald-400 animate-scan" />

            <Fingerprint className="w-24 h-24 text-emerald-500 z-10" />
          </div>

          <p className="text-gray-500 mt-6 text-sm">
            Letakkan jari pasien pada sensor fingerprint
          </p>

          <button
            onClick={handleSuccess}
            className="mt-8 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg text-sm"
          >
            Simulasikan Scan Berhasil
          </button>
        </div>
      </div>

      {/* SCAN ANIMATION */}
      <style>
        {`
          @keyframes scan {
            0% { top: 0 }
            100% { top: 100% }
          }
          .animate-scan {
            animation: scan 1.5s linear infinite;
          }
        `}
      </style>
    </>
  );
}
