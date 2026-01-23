import React, { useState } from "react";
import FingerprintModal from "./FingerprintModal";

export default function BiometricScan() {
  const [showFingerprint, setShowFingerprint] = useState(false);
  const [pasien, setPasien] = useState(null);

  return (
    <>
      <div className="container mx-auto px-4">
        <div className="bg-white shadow rounded p-6">

          <h3 className="text-lg font-bold mb-6">
            Pendaftaran Pasien Biometrik
          </h3>

          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setShowFingerprint(true)}
              className="bg-emerald-600 text-white px-6 py-3 rounded"
            >
              Fingerprint
            </button>

            <button className="bg-blue-600 text-white px-6 py-3 rounded">
              Face Detect
            </button>
          </div>

          {pasien && (
            <div className="p-4 border rounded bg-blueGray-50">
              <p><b>Nama:</b> {pasien.nama}</p>
              <p><b>NIK:</b> {pasien.nik}</p>
              <p><b>No RM:</b> {pasien.noRM}</p>
            </div>
          )}
        </div>
      </div>

      {/* 🔥 MODAL DIRENDER DI LUAR LAYOUT */}
      {showFingerprint && (
        <FingerprintModal
          onClose={() => setShowFingerprint(false)}
          onSuccess={(data) => {
            setPasien(data);
            setShowFingerprint(false);
          }}
        />
      )}
    </>
  );
}
