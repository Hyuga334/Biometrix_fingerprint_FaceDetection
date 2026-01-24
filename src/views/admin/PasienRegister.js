import React, { useState } from "react";
import FingerprintModal from "views/admin/FingerprintModal";

export default function PasienRegister() {
const [form, setForm] = useState({

noRM: "",
nama: "",
nik: "",
gender: "",
tanggalLahir: "",
alamat: "",
noHp: "",
});

const [showFingerprint, setShowFingerprint] = useState(false);
const [fingerprintDone, setFingerprintDone] = useState(false);

const handleChange = (e) => {
setForm({
...form,
[e.target.name]: e.target.value,
});
};

const handleSubmit = (e) => {
e.preventDefault();
alert("Data pasien berhasil disimpan (simulasi)");
};

return (
<>
    <div className="container mx-auto px-4">
        <div className="flex flex-wrap">
            <div className="w-full px-4">
                <div className="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded bg-white">

                    {/* HEADER */}
                    <div className="rounded-t px-6 py-4 border-b">
                        <h3 className="font-semibold text-lg text-blueGray-700">
                            Pendaftaran Pasien Biometrik
                        </h3>
                        <p className="text-sm text-blueGray-400">
                            Isi data pasien dan lakukan perekaman biometrik
                        </p>
                    </div>

                    {/* FORM */}
                    <form onSubmit={handleSubmit} className="px-6 py-6">
                        <div className="flex flex-wrap">

                            {/* Nomor RM */}
                            <div className="w-full md:w-6/12 px-4 mb-4">
                                <label className="block text-xs font-bold mb-2 text-blueGray-600">
                                    Nomor Rekam Medis
                                </label>
                                <input type="text" name="noRM" value={form.noRM} onChange={handleChange}
                                    className="w-full px-3 py-2 border rounded shadow" placeholder="RM-001" required />
                            </div>

                            {/* Nama */}
                            <div className="w-full md:w-6/12 px-4 mb-4">
                                <label className="block text-xs font-bold mb-2 text-blueGray-600">
                                    Nama Lengkap
                                </label>
                                <input type="text" name="nama" value={form.nama} onChange={handleChange}
                                    className="w-full px-3 py-2 border rounded shadow" placeholder="Nama pasien"
                                    required />
                            </div>

                            {/* NIK */}
                            <div className="w-full md:w-6/12 px-4 mb-4">
                                <label className="block text-xs font-bold mb-2 text-blueGray-600">
                                    NIK
                                </label>
                                <input type="text" name="nik" value={form.nik} onChange={handleChange}
                                    className="w-full px-3 py-2 border rounded shadow" placeholder="16 digit NIK"
                                    required />
                            </div>

                            {/* Gender */}
                            <div className="w-full md:w-6/12 px-4 mb-4">
                                <label className="block text-xs font-bold mb-2 text-blueGray-600">
                                    Jenis Kelamin
                                </label>
                                <select name="gender" value={form.gender} onChange={handleChange}
                                    className="w-full px-3 py-2 border rounded shadow" required>
                                    <option value="">-- Pilih --</option>
                                    <option value="Laki-laki">Laki-laki</option>
                                    <option value="Perempuan">Perempuan</option>
                                </select>
                            </div>

                            {/* Tanggal Lahir */}
                            <div className="w-full md:w-6/12 px-4 mb-4">
                                <label className="block text-xs font-bold mb-2 text-blueGray-600">
                                    Tanggal Lahir
                                </label>
                                <input type="date" name="tanggalLahir" value={form.tanggalLahir}
                                    onChange={handleChange} className="w-full px-3 py-2 border rounded shadow"
                                    required />
                            </div>

                            {/* No HP */}
                            <div className="w-full md:w-6/12 px-4 mb-4">
                                <label className="block text-xs font-bold mb-2 text-blueGray-600">
                                    Nomor HP
                                </label>
                                <input type="text" name="noHp" value={form.noHp} onChange={handleChange}
                                    className="w-full px-3 py-2 border rounded shadow" placeholder="08xxxxxxxxxx" />
                            </div>

                            {/* Alamat */}
                            <div className="w-full px-4 mb-4">
                                <label className="block text-xs font-bold mb-2 text-blueGray-600">
                                    Alamat
                                </label>
                                <textarea name="alamat" value={form.alamat} onChange={handleChange} className="w-full px-3 py-2 border rounded shadow"
                                    rows="3" placeholder="Alamat lengkap"></textarea>
                            </div>

                        </div>

                        {/* BIOMETRIK SECTION */}
                        <div className="mt-6 p-4 border rounded bg-blueGray-50">
                            <h4 className="font-semibold text-blueGray-700 mb-2">
                                Perekaman Biometrik
                            </h4>

                            <p className="text-sm text-blueGray-500 mb-3">
                                Silakan lakukan perekaman wajah dan sidik jari pasien
                            </p>

                            <div className="flex gap-4">
                                <button type="button" className="bg-lightBlue-500 text-white px-4 py-2 rounded shadow">
                                    Rekam Wajah
                                </button>

                                <button type="button" onClick={()=> setShowFingerprint(true)}
                                    className={`px-4 py-2 rounded shadow text-white ${
                                    fingerprintDone ? "bg-emerald-700" : "bg-emerald-500"
                                    }`}
                                    >
                                    {fingerprintDone ? "Sidik Jari Terekam ✓" : "Scan Sidik Jari"}
                                </button>


                            </div>
                        </div>

                        {/* SUBMIT */}
                        <div className="text-right mt-6">
                            <button type="submit"
                                className="bg-blueGray-800 text-white px-6 py-3 rounded shadow hover:shadow-lg">
                                Simpan Data Pasien
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    </div>
    {showFingerprint && (
    <FingerprintModal onClose={()=> setShowFingerprint(false)}
        onSuccess={() => {
        // 🔥 SIMPAN DATA PASIEN KE "DATABASE"
        localStorage.setItem(
        "pasienTerdaftar",
        JSON.stringify(form)
        );

        setFingerprintDone(true);
        setShowFingerprint(false);
        }}
        />
        )}

</>
);
}
