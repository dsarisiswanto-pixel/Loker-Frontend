import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api";

function Detail() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [preview, setPreview] = useState(false);

  const toArray = (value) => {
    if (Array.isArray(value)) return value;
    if (typeof value === "string") return value.split(",").map(v => v.trim());
    return [];
  };

  const formatRupiah = (number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(number || 0);

  useEffect(() => {
    const fetchJob = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/jobs/detail/${id}`);
        setJob(res.data.data);
      } catch (error) {
        console.error(error);
        setJob(null);
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen animate-pulse bg-gray-100">
        <div className="h-14 bg-gray-200"></div>
        <div className="h-[300px] bg-gray-300"></div>
        <div className="max-w-5xl mx-auto p-6 space-y-4">
          <div className="h-6 bg-gray-200 w-1/3 rounded"></div>
          <div className="h-4 bg-gray-200 w-full rounded"></div>
          <div className="h-4 bg-gray-200 w-5/6 rounded"></div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center">
        <h1 className="text-xl font-semibold">Data tidak ditemukan</h1>
        <Link to="/loker" className="text-[#211086] mt-3">
          ← Kembali
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {preview && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <img
            src={job.image}
            alt="preview"
            className="max-h-[90vh] max-w-[95vw] object-contain rounded-xl"
          />
          <button
            onClick={() => setPreview(false)}
            className="absolute top-4 right-4 bg-white text-black px-3 py-1 rounded-full"
          >
            ✕
          </button>
        </div>
      )}

  
      <div className="sticky top-0 z-40 bg-[#211086] text-white px-4 py-3 font-semibold shadow-md">
        RRTC
      </div>

     
      <div className="relative h-[280px] sm:h-[350px] md:h-[420px] overflow-hidden">
        <img
          src={job.image}
          alt="poster"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0b3a] via-[#211086cc] to-transparent" />

        <div className="absolute bottom-0 w-full p-5 sm:p-8 text-white max-w-5xl">
          <p className="text-xs sm:text-sm opacity-80">
            {job.company} • 2026
          </p>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-300 mt-1">
            {job.title}
          </h1>

          <div className="flex flex-wrap gap-2 mt-3">
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">
              {job.type ?? "Full Time"}
            </span>
            <span className="bg-white/20 px-3 py-1 rounded-full text-xs">
              {job.criteria ?? "-"}
            </span>
          </div>

          <p className="mt-3 text-xs sm:text-sm text-gray-200 line-clamp-2 max-w-xl">
            {job.description}
          </p>
        </div>

        <button
         onClick={() => setPreview(true)}
          className="absolute bottom-4 right-4 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-white/10 border border-white/30 backdrop-blur-md hover:bg-white/20 transition"
        >
          Lihat Poster
        </button>
      </div>

    
      <div className="max-w-6xl mx-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-6">

        
        <div className="md:col-span-2 space-y-5">

          
          <Link
            to="/loker"
            className="inline-block text-sm text-[#211086] hover:underline"
          >
            ← Kembali ke Loker
          </Link>

          <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-6">
            <h2 className="text-lg font-semibold mb-2">Deskripsi Pekerjaan</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              {job.description}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-6">
            <h2 className="text-lg font-semibold mb-3">Keahlian</h2>
            <div className="flex flex-wrap gap-2">
              {toArray(job.skills).map((s, i) => (
                <span
                  key={i}
                  className="bg-[#211086]/10 text-[#211086] px-3 py-1 rounded-full text-xs"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-6">
            <h2 className="text-lg font-semibold mb-3">Benefit</h2>
            <ul className="list-disc pl-5 text-gray-600 text-sm space-y-1">
              {toArray(job.benefits).map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        </div>

     
        <div className="space-y-5">

          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h2 className="text-lg font-semibold mb-3">Informasi</h2>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-gray-400">Perusahaan</p>
                <p className="font-medium">{job.company}</p>
              </div>

              <div>
                <p className="text-gray-400">Lokasi</p>
                <p className="font-medium">{job.location}</p>
              </div>

              <div>
                <p className="text-gray-400">Gaji</p>
                <p className="font-medium text-green-600">
                  {formatRupiah(job.price)}
                </p>
              </div>

              <div>
                <p className="text-gray-400">Tipe</p>
                <p className="font-medium">{job.time}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-5 space-y-3">
            <a
              href={`https://wa.me/6281234567890?text=Halo,%20saya%20ingin%20melamar%20${job.title}`}
              className="block text-center bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition"
            >
              WhatsApp
            </a>

            <a
              href={`mailto:hrd@perusahaan.com?subject=Lamaran ${job.title}`}
              className="block text-center bg-blue-500 text-white py-3 rounded-xl font-semibold hover:bg-blue-600 transition"
            >
              Email
            </a>

            <Link
              to={`/loker/${job.id}/apply`}
              className="block text-center bg-[#211086] text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              Lamar Sekarang
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Detail;