import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function Loker() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get("/jobs");
        setJobs(res.data.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchJobs();
  }, []);

  const jobsPerPage = 6;

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.company} ${job.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatRupiah = (number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(number);

  const indexOfLast = currentPage * jobsPerPage;
  const indexOfFirst = indexOfLast - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 to-gray-100">

      <div className="bg-[#211086] border-b shadow-sm animate-slideDown">
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between">
          <h1 className="text-white font-semibold text-xl">RRTC</h1>
          <div className="text-white text-sm">Menu Loker</div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 flex-1">

        <div className="relative w-full aspect-[16/6] rounded-xl overflow-hidden mb-8 bg-gray-200 animate-fadeIn">
          <img
            src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c"
            className="w-full h-full object-cover transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-[#211086]/80 animate-fadeIn"></div>

          <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">

            <div className="text-sm text-gray-300 mb-2 animate-slideUp">
              Admin RRTC • 30 Sep, 2025
            </div>

            <h1 className="text-2xl md:text-3xl font-bold text-yellow-300 animate-zoomIn">
              Tips Pajak UMKM 2025
            </h1>

            <p className="mt-2 text-sm max-w-md animate-fadeIn">
              Artikel ini membahas tips pajak terbaru untuk UMKM agar lebih mudah dalam pelaporan.
            </p>

            <button className="mt-3 text-blue-400 hover:underline animate-slideUp">
              SELENGKAPNYA →
            </button>
          </div>
        </div>

        <div className="mb-6 animate-slideUp">
          <h1 className="text-3xl font-bold text-gray-800">
            Lowongan Kerja
          </h1>
          <p className="text-gray-500 mt-1 text-sm">
            Temukan pekerjaan terbaik untuk karirmu 🚀
          </p>
        </div>

        <div className="mb-6 animate-fadeIn">
          <input
            type="text"
            placeholder="Cari pekerjaan..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#211086]"
          />
        </div>

        {currentJobs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {currentJobs.map((job, i) => (
              <div
                key={job.id}
                className="animate-fadeIn"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div className="bg-white border-l-4 border-[#211086] rounded-r-xl p-5 hover:shadow-lg transition flex flex-col h-full animate-slideUp">

                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-200 flex items-center justify-center">
                      <img
                        src={job.logo}
                        alt="logo"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold">
                        {job.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {job.company}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-sm text-gray-400">📍 {job.location}</p>
                    <p className="text-sm text-green-600 font-semibold mt-2">
                      {formatRupiah(job.price)}
                    </p>
                  </div>

                  <div className="flex justify-between mt-auto pt-5">
                    <span className="text-xs px-3 py-1 bg-[#211086]/10 text-[#211086] rounded-full">
                      {job.time}
                    </span>

                    <Link
                      to={`/loker/${job.id}`}
                      className="text-sm text-[#211086] hover:underline"
                    >
                      Detail →
                    </Link>
                  </div>

                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="text-center py-16 text-gray-500">
            <p className="text-lg font-medium">🔍 Pencarian tidak ditemukan</p>
            <p className="text-sm mt-2">Coba kata kunci lain ya</p>
          </div>
        )}

        {filteredJobs.length > 0 && (
          <div className="flex justify-center mt-8 gap-2 flex-wrap animate-fadeIn">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-4 py-2 rounded-lg text-sm ${
                  currentPage === i + 1
                    ? "bg-[#211086] text-white"
                    : "bg-white border text-gray-600"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}

      </div>

      <div className="bg-[#211086] mt-10 animate-fadeIn">
        <div className="max-w-6xl mx-auto px-6 py-4 text-center text-sm text-gray-200">
          © 2026 RRTC
        </div>
      </div>

    </div>
  );
}

export default Loker;