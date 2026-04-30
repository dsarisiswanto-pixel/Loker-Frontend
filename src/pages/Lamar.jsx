import { useParams, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api";

function Apply() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    education: "",
    experience: "",
    cv: null,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState({ show: false, type: "", message: "" });

  const handleChange = (e) => {
    if (e.target.name === "cv") {
      const file = e.target.files[0];

      if (file) {
        const allowed = [
          "application/pdf",
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];

        if (!allowed.includes(file.type)) {
          setErrors((prev) => ({
            ...prev,
            cv: ["File harus PDF, DOC, atau DOCX"],
          }));
          return;
        }

        setErrors((prev) => ({ ...prev, cv: null }));
        setForm({ ...form, cv: file });
      }
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
  };

  const removeFile = () => {
    setForm({ ...form, cv: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });

      await api.post(`/jobs/${id}/apply`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setModal({
        show: true,
        type: "success",
        message: "Lamaran berhasil dikirim ✅",
      });

      setForm({
        name: "",
        email: "",
        phone: "",
        address: "",
        education: "",
        experience: "",
        cv: null,
      });

    } catch (error) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      }

      let message = error.response?.data?.message;

      if (message === "You have already applied for this job") {
        message = "Kamu sudah melamar pekerjaan ini";
      }

      setModal({
        show: true,
        type: "error",
        message: message || "Gagal mengirim lamaran",
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 p-6">

      {modal.show && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-xl p-6 w-[320px] text-center animate-zoomIn">
            <h2 className={`text-lg font-semibold ${modal.type === "success" ? "text-green-600" : "text-red-500"}`}>
              {modal.type === "success" ? "Berhasil" : "Error"}
            </h2>

            <p className="text-sm text-gray-600 mt-2">{modal.message}</p>

            <button
              onClick={() => {
                setModal({ ...modal, show: false });

                if (modal.type === "success") {
                  navigate(`/loker/${id}`);
                }
              }}
              className="mt-4 px-4 py-2 bg-[#211086] text-white rounded-lg"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      <div className="max-w-6xl mx-auto">

        <Link to="/loker" className="text-sm text-[#211086] mb-6 inline-block">
          ← Kembali ke Loker
        </Link>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-lg animate-slideUp">

            <h1 className="text-2xl font-bold text-[#211086] mb-6">
              Lamar Pekerjaan
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="grid md:grid-cols-2 gap-4">

                <div>
                  <input name="name" placeholder="Nama" value={form.name} onChange={handleChange} className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-[#211086]" />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name[0]}</p>}
                </div>

                <div>
                  <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-[#211086]" />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email[0]}</p>}
                </div>

                <div>
                  <input name="phone" placeholder="No HP" value={form.phone} onChange={handleChange} className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-[#211086]" />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone[0]}</p>}
                </div>

                <div>
                  <input name="education" placeholder="Pendidikan" value={form.education} onChange={handleChange} className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-[#211086]" />
                  {errors.education && <p className="text-red-500 text-xs mt-1">{errors.education[0]}</p>}
                </div>

              </div>

              <div>
                <input name="address" placeholder="Alamat" value={form.address} onChange={handleChange} className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-[#211086]" />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address[0]}</p>}
              </div>

              <div>
                <textarea name="experience" placeholder="Pengalaman" value={form.experience} onChange={handleChange} className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-[#211086]" />
                {errors.experience && <p className="text-red-500 text-xs mt-1">{errors.experience[0]}</p>}
              </div>

              <div>
                <input type="file" name="cv" onChange={handleChange} className="w-full" />

                {form.cv && (
                  <div className="mt-2 flex items-center justify-between bg-gray-100 p-2 rounded">
                    <span className="text-sm">{form.cv.name}</span>
                    <button
                      type="button"
                      onClick={removeFile}
                      className="text-red-500 font-bold"
                    >
                      ✕
                    </button>
                  </div>
                )}

                <p className="text-xs text-gray-400 mt-1">
                  Format yang didukung: PDF, DOC, DOCX
                </p>

                {errors.cv && <p className="text-red-500 text-xs mt-1">{errors.cv[0]}</p>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#211086] text-white py-3 rounded-lg font-semibold hover:scale-[1.02] transition"
              >
                {loading ? "Mengirim..." : "Kirim Lamaran"}
              </button>

            </form>

          </div>

          <div className="space-y-6">

            <div className="bg-white p-6 rounded-2xl shadow animate-fadeIn">
              <h2 className="font-semibold text-lg mb-3">Tips</h2>
              <ul className="text-sm text-gray-600 space-y-2 list-disc pl-5">
                <li>Isi data lengkap</li>
                <li>Gunakan CV terbaru</li>
                <li>Email harus aktif</li>
              </ul>
            </div>

            <div className="bg-[#211086] text-white p-6 rounded-2xl shadow">
              <h2 className="font-semibold text-lg mb-2">Semangat!</h2>
              <p className="text-sm text-gray-200">
                Kesempatan besar dimulai dari langkah kecil 🚀
              </p>
            </div>      

          </div>

        </div>

      </div>

    </div>
  );
}

export default Apply;