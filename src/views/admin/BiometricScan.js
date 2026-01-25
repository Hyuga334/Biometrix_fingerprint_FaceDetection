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
    <div>
      {/* PAGE CONTENT */}
      <div className="container mx-auto px-4">
        <div className="bg-white shadow rounded p-6">
          <h3 className="text-xl font-semibold text-slate-800">
    Autentikasi Biometrik Pasien
  </h3>

  <p className="text-sm text-slate-500 mt-1 max-w-2xl">
    Lakukan pemindaian biometrik (sidik jari atau wajah) untuk memverifikasi
    identitas pasien yang telah terdaftar di sistem.
  </p>

          {/* BUTTON */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setShowFingerprint(true)}
              className="bg-emerald-600 text-black px-6 py-3 rounded shadow"
            >
              Scan Fingerprint
            </button>

          </div>
          <button
  onClick={() => setShowFace(true)}
  className="bg-blue-600 text-black px-6 py-3 rounded shadow"
>
  Face Detect
</button>


          {/* TABLE DATA */}
          {pasienList.length > 0 && (
            <div className="mt-6 bg-white rounded-xl shadow overflow-x-auto">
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
                    <tr key={p.id} className="border-t hover:bg-slate-50">
                      <td className="p-3">{i + 1}</td>
                      <td className="p-3">{p.noRM}</td>
                      <td className="p-3">{p.nama}</td>
                      <td className="p-3">{p.nik}</td>
                      <td className="p-3 text-emerald-600 font-semibold">
                        ✔ {p.status}
                      </td>
                      <td className="p-3 flex gap-2">
                        <button
                          onClick={() => handleEdit(i)}
                          className="px-3 py-1 bg-emerald-500 text-white rounded text-xs"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="px-3 py-1 bg-red-500 text-white rounded text-xs"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {pasienList.length === 0 && (
            <p className="text-sm text-slate-500 mt-4">
              Belum ada data pasien yang terverifikasi biometrik
            </p>
          )}
        </div>
      </div>

      {/* MODAL */}
      {showFace && (
  <FaceDetectModal
    onClose={() => setShowFace(false)}
    onSuccess={handleScanSuccess}
  />
)}

      {showFingerprint && (
        <FingerprintModal
          onClose={() => setShowFingerprint(false)}
          onSuccess={handleScanSuccess}
          
        />
      )}

    </div>
  );
}
