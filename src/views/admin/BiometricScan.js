import React, { useState } from "react";
import FingerprintModal from "views/admin/FingerprintModal";

export default function BiometricScan() {
const [showFingerprint, setShowFingerprint] = useState(false);
const [pasien, setPasien] = useState(null);
const handleScanSuccess = () => {
const data = localStorage.getItem("pasienTerdaftar");

if (data) {
setPasien(JSON.parse(data));
} else {
alert("Data pasien belum terdaftar");
}

setShowFingerprint(false);
};


return (
<div>
    {/* PAGE CONTENT */}
    <div className="container mx-auto px-4">
        <div className="bg-white shadow rounded p-6">
            <h3 className="text-lg font-bold mb-6">
                Pendaftaran Pasien Biometrik
            </h3>

            <div className="flex gap-4 mb-6">
                <button onClick={()=> setShowFingerprint(true)}
                    className="bg-emerald-600 text-black px-6 py-3 rounded"
                    >
                    Fingerprint
                </button>

                <button className="bg-blue-600 text-black px-6 py-3 rounded">
                    Face Detect
                </button>
            </div>

            {pasien && (
  <div className="mt-6 bg-white border rounded-xl shadow-sm p-6">
    <h4 className="font-semibold text-slate-700 mb-4">
      Data Pasien Terverifikasi
    </h4>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
      <div>
        <span className="text-slate-500">Nama Pasien</span>
        <p className="font-medium text-slate-800">{pasien.nama}</p>
      </div>

      <div>
        <span className="text-slate-500">Nomor Rekam Medis</span>
        <p className="font-medium text-slate-800">{pasien.noRM}</p>
      </div>

      <div>
        <span className="text-slate-500">NIK</span>
        <p className="font-medium text-slate-800">{pasien.nik}</p>
      </div>

      <div>
        <span className="text-slate-500">Status</span>
        <p className="inline-flex items-center gap-1 text-emerald-600 font-semibold">
          ✔ Terverifikasi Biometrik
        </p>
      </div>
    </div>
  </div>
)}
        </div>
    </div>

    {/* 🔥 MODAL DIRENDER DI DALAM LAYOUT */}
    {showFingerprint && (
    <FingerprintModal onClose={()=> setShowFingerprint(false)}
        onSuccess={handleScanSuccess}
        />
        )}
</div>
);
}
