import React, { useState, useEffect } from "react";
import FingerprintModal from "views/admin/FingerprintModal";
import FaceDetectModal from "views/admin/FaceDetectModal";

export default function BiometricScan() {
const [showFingerprint, setShowFingerprint] = useState(false);
const [showFace, setShowFace] = useState(false);
const [pasienList, setPasienList] = useState([]);

/* ===============================
LOAD DATA SAAT HALAMAN DIBUKA
=============================== */
useEffect(() => {
const data = localStorage.getItem("pasienBiometrik");
if (data) {
try {
setPasienList(JSON.parse(data));
} catch {
setPasienList([]);
}
}
}, []);

/* ===============================
HANDLE SCAN SUCCESS
=============================== */
const handleScanSuccess = () => {
const pasienTerdaftar = localStorage.getItem("pasienTerdaftar");

if (!pasienTerdaftar) {
alert("Belum ada pasien terdaftar");
return;
}

const pasien = JSON.parse(pasienTerdaftar);

const newPasien = {
id: Date.now(),
noRM: pasien.noRM,
nama: pasien.nama,
nik: pasien.nik,
status: "Terverifikasi",
};

const updatedList = [...pasienList, newPasien];

setPasienList(updatedList);
localStorage.setItem("pasienBiometrik", JSON.stringify(updatedList));

setShowFingerprint(false);
};

/* ===============================
HANDLE DELETE
=============================== */
const handleDelete = (id) => {
if (!window.confirm("Hapus data pasien?")) return;

const updated = pasienList.filter((p) => p.id !== id);
setPasienList(updated);
localStorage.setItem("pasienBiometrik", JSON.stringify(updated));
};

/* ===============================
HANDLE EDIT (SIMULASI)
=============================== */
const handleEdit = (index) => {
const pasien = pasienList[index];
alert(`Edit pasien: ${pasien.nama} (simulasi)`);
};

return (
<>
    <div className="container mx-auto px-4">
        <div className="flex flex-wrap">
            <div className="w-full px-4">
                <div className="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded bg-white">

                    {/* ================= HEADER ================= */}
                    <div className="rounded-t px-6 py-4 border-b">
                        <h3 className="font-semibold text-lg text-blueGray-700">
                            Autentikasi Biometrik Pasien
                        </h3>
                        <p className="text-sm text-blueGray-400">
                            Lakukan pemindaian biometrik untuk memverifikasi pasien yang telah terdaftar
                        </p>
                    </div>

                    {/* ================= BODY ================= */}
                    <div className="px-6 py-6">

                        {/* ===== SCAN BIOMETRIK SECTION ===== */}
                        <div className="p-4 border rounded bg-blueGray-50 mb-6">
                            <h4 className="font-semibold text-blueGray-700 mb-2">
                                Scan Biometrik
                            </h4>

                            <p className="text-sm text-blueGray-500 mb-4">
                                Pilih metode biometrik yang tersedia untuk melakukan verifikasi pasien
                            </p>

                            <div className="flex flex-wrap gap-3">
                                <button onClick={()=> setShowFingerprint(true)}
                                    className="
      inline-flex items-center gap-2
      bg-emerald-500 hover:bg-emerald-600
      text-white text-sm font-semibold
      px-6 py-3
      rounded-lg shadow-md
      transition duration-200
      active:scale-95
    "
                                    >
                                    <i className="fas fa-fingerprint text-base"></i>
                                    Scan Sidik Jari
                                </button>

                                <button onClick={()=> setShowFace(true)}
                                    className="
    inline-flex items-center gap-2
    bg-lightBlue-500 hover:bg-lightBlue-600
    text-white text-sm font-semibold
    px-6 py-3
    rounded-lg shadow-md
    transition duration-200
    active:scale-95
  "
                                    >
                                    <i className="fas fa-user text-base"></i>
                                    Face Detect
                                </button>

                            </div>
                        </div>

                        {/* ===== DATA PASIEN SECTION ===== */}
                        {pasienList.length > 0 ? (
                        <div className="border rounded shadow-sm overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead className="bg-blueGray-50">
                                    <tr>
                                        <th className="p-3 text-left">No</th>
                                        <th className="p-3 text-left">No RM</th>
                                        <th className="p-3 text-left">Nama</th>
                                        <th className="p-3 text-left">NIK</th>
                                        <th className="p-3 text-left">Status</th>
                                        <th className="p-3 text-left">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pasienList.map((p, i) => (
                                    <tr key={p.id} className="border-t hover:bg-blueGray-50">
                                        <td className="p-3">{i + 1}</td>
                                        <td className="p-3">{p.noRM}</td>
                                        <td className="p-3">{p.nama}</td>
                                        <td className="p-3">{p.nik}</td>
                                        <td className="p-3 text-emerald-600 font-semibold">
                                            ✔ Terverifikasi
                                        </td>
                                        <td className="p-3 flex gap-2">
                                            <button className="px-3 py-1 bg-emerald-500 text-white rounded text-xs">
                                                Edit
                                            </button>
                                            <button className="px-3 py-1 bg-red-500 text-white rounded text-xs">
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        ) : (
                        <p className="text-sm text-blueGray-400">
                            Belum ada data pasien yang terverifikasi biometrik
                        </p>
                        )}

                    </div>
                </div>
            </div>
        </div>
    </div>

    {/* ===== MODAL TIDAK DIUBAH ===== */}
    {showFingerprint && (
    <FingerprintModal onClose={()=> setShowFingerprint(false)}
        onSuccess={handleScanSuccess}
        />
        )}
        {showFace && (
  <FaceDetectModal
    onClose={() => setShowFace(false)}
    onSuccess={handleScanSuccess}
  />
)}

</>
);
}
