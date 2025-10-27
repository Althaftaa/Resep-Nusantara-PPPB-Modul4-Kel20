// src/pages/ProfilePage.jsx
import { useState, useEffect } from "react";
// Import ikon yang relevan
import {
  Users,
  User,
  Mail,
  MapPin,
  Settings,
  LogOut,
  Code,
} from "lucide-react";

// Data Kelompok (Ganti dengan data kelompok Anda)
const groupInfo = {
  groupName: "Kelompok 20 - Shift 04",
  course: "Praktikum Pemrograman Perangkat Bergerak",
  members: [
    { name: "ALTHAF MUHAMMAD TAFTAZANI", nim: "21120123120014" },
    { name: "MUHAMMAD ARIF MAULANA", nim: "21120123130111" },
    { name: "DIMAS AGUS SAPUTRA", nim: "21120123120038" },
    { name: "JUSTIN ADVANI", nim: "21120123120031" },
  ],
  location: "Teknik Komputer - Universitas Diponegoro",
  avatarUrl: "https://via.placeholder.com/150/771796", // URL Avatar generik atau kelompok
};

export default function ProfilePage() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Memicu animasi setelah komponen dimuat
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-8 pb-20 md:pb-8 transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div
          className={`bg-white rounded-3xl shadow-lg p-6 md:p-8 mb-8 flex flex-col md:flex-row items-center gap-6 transform transition-all duration-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          {/* Ganti avatar statis dengan avatar kelompok */}
          <img
            src={groupInfo.avatarUrl}
            alt={`Logo ${groupInfo.groupName}`}
            className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-blue-200 shadow-md bg-gray-200 flex items-center justify-center text-gray-500" // Tambahkan style fallback jika gambar tidak ada
          >
            {/* Fallback jika gambar tidak tampil */}
            {/* <Users size={48} /> */}
          </img>

          <div className="text-center md:text-left flex-1">
            <h1 className="text-2xl md:text-4xl font-bold text-slate-800">
              {groupInfo.groupName}
            </h1>
            <p className="text-md text-slate-500">{groupInfo.course}</p>
            <div className="flex items-center justify-center md:justify-start gap-4 mt-2 text-sm text-slate-600">
              <span className="flex items-center gap-1.5">
                <MapPin size={16} /> {groupInfo.location}
              </span>
            </div>
          </div>
        </div>

        {/* Anggota Kelompok Section */}
        <div
          style={{ transitionDelay: `150ms` }}
          className={`bg-white rounded-2xl shadow-md p-6 mb-8 transform transition-all duration-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <h2 className="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2">
            <Users size={24} className="text-blue-500" />
            Anggota Kelompok
          </h2>
          <div className="space-y-3">
            {groupInfo.members.map((member, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100"
              >
                <User size={20} className="text-slate-500" />
                <div>
                  <p className="font-semibold text-slate-800">{member.name}</p>
                  <p className="text-sm text-slate-500">{member.nim}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Informasi Tambahan Section (Opsional) */}
        <div
          style={{ transitionDelay: "300ms" }}
          className={`bg-white rounded-2xl shadow-md p-6 mb-8 transform transition-all duration-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <h2 className="text-xl font-bold text-slate-700 mb-4 flex items-center gap-2">
            <Code size={24} className="text-green-500" />
            Tentang Proyek
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Aplikasi ini dibuat sebagai bagian dari {groupInfo.course}.
            Tujuannya adalah untuk menerapkan konsep Pengembangan Aplikasi
            Mobile Lintas Platform menggunakan React dan Vite, termasuk fitur
            PWA, navigasi, state management, dan interaksi API (data lokal).
          </p>
        </div>

        {/* Menu Section (Pengaturan - bisa dipertahankan atau dihapus) */}
        <div
          style={{ transitionDelay: "450ms" }}
          className={`bg-white rounded-2xl shadow-md p-6 transform transition-all duration-500 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
          }`}
        >
          <h2 className="text-xl font-bold text-slate-700 mb-4">Pengaturan</h2>
          <div className="space-y-2">
            <button className="w-full text-left flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-slate-600">
              <Settings size={20} />
              <span>Pengaturan Akun (Contoh)</span>
            </button>
            <button className="w-full text-left flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors text-slate-600">
              <LogOut size={20} className="text-red-500" />
              <span className="text-red-500">Keluar (Contoh)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
