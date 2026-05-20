import React, { useState } from "react";
import { User, School, BookOpen, GraduationCap, Calendar, Clock, Wand2, RotateCcw } from "lucide-react";

export interface IdentityData {
  teacherName: string;
  schoolName: string;
  level: string;
  subject: string;
  phase: string;
  class: string;
  semester: string;
  duration: string;
  topic: string;
  model: string;
  studentHobbies: string;
  studentBackground: string;
  learningStyles: string;
  studentEnv: string;
  creationPlace: string;
  teacherNip: string;
  principalName: string;
  principalNip: string;
  schoolLogo?: string;
  agencyLogo?: string;
}

interface IdentityFormProps {
  data: IdentityData;
  onChange: (data: IdentityData) => void;
  onReset?: () => void;
}

export const IdentityForm: React.FC<IdentityFormProps> = ({ data, onChange, onReset }) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, name: "schoolLogo" | "agencyLogo") => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange({ ...data, [name]: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
          <GraduationCap size={20} />
        </div>
        <h3 className="text-lg font-semibold">Identitas & Profil Murid</h3>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {/* Identitas Dasar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <User size={14} className="text-gray-400" /> Nama Guru
            </label>
            <input type="text" name="teacherName" value={data.teacherName} onChange={handleChange} placeholder="Nama Guru" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <School size={14} className="text-gray-400" /> Nama Sekolah
            </label>
            <input type="text" name="schoolName" value={data.schoolName} onChange={handleChange} placeholder="Nama Sekolah" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Jenjang</label>
            <select name="level" value={data.level} onChange={handleChange} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm">
              <option value="SD">SD</option>
              <option value="SMP">SMP</option>
              <option value="SMA">SMA</option>
              <option value="SMK">SMK</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Mapel</label>
            <input type="text" name="subject" value={data.subject} onChange={handleChange} placeholder="Sosiologi" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Fase / Kelas</label>
            <div className="flex gap-2">
              <select name="phase" value={data.phase} onChange={handleChange} className="w-1/2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm">
                <option value="A">A</option><option value="B">B</option><option value="C">C</option><option value="D">D</option><option value="E">E</option><option value="F">F</option>
              </select>
              <select name="class" value={data.class} onChange={handleChange} className="w-1/2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm">
                <option value="" disabled>Kelas</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(num => (
                  <option key={num} value={num.toString()}>{num}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-4">
          <div className="space-y-1.5 md:col-span-2">
            <label className="text-sm font-medium text-gray-700">Model Pembelajaran</label>
            <input type="text" name="model" list="model-options" value={data.model} onChange={handleChange} placeholder="Misal: PjBL" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
            <datalist id="model-options">
              <option value="Problem Based Learning (PBL)" />
              <option value="Project Based Learning (PjBL)" />
              <option value="Inquiry Learning" />
              <option value="Discovery Learning" />
              <option value="Cooperative Learning" />
              <option value="Teaching at the Right Level (TaRL)" />
              <option value="Berdiferensiasi" />
              <option value="Flipped Classroom" />
              <option value="Blended Learning" />
            </datalist>
          </div>
        </div>

        {/* Profil Murid Section */}
        <div className="space-y-4 border-t pt-4">
          <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Data Profil Murid</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Hobi/Minat</label>
              <input type="text" name="studentHobbies" list="hobi-options" value={data.studentHobbies} onChange={handleChange} placeholder="Musik, Game, Canva..." className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
              <datalist id="hobi-options">
                <option value="Olahraga (Sepak Bola, Basket, dll)" />
                <option value="Seni (Musik, Tari, Melukis)" />
                <option value="Teknologi & Game" />
                <option value="Membaca & Menulis" />
                <option value="Sains & Eksperimen" />
              </datalist>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Gaya Belajar</label>
              <input type="text" name="learningStyles" list="gaya-belajar-options" value={data.learningStyles} onChange={handleChange} placeholder="Visual, Diskusi, Proyek..." className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
              <datalist id="gaya-belajar-options">
                <option value="Visual (Melihat gambar, grafik, video)" />
                <option value="Auditori (Mendengar penjelasan, diskusi)" />
                <option value="Kinestetik (Praktik langsung, bergerak)" />
                <option value="Membaca/Menulis (Mencatat, membaca teks)" />
              </datalist>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Latar Belakang</label>
              <input type="text" name="studentBackground" list="latar-belakang-options" value={data.studentBackground} onChange={handleChange} placeholder="Anak Nelayan, Pesisir..." className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
              <datalist id="latar-belakang-options">
                <option value="Keluarga Petani/Pekebun" />
                <option value="Keluarga Nelayan/Pesisir" />
                <option value="Keluarga Pekerja Kantoran/Pabrik" />
                <option value="Keluarga Pedagang/Wiraswasta" />
                <option value="Latar Belakang Campuran" />
              </datalist>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Lingkungan</label>
              <input type="text" name="studentEnv" list="lingkungan-options" value={data.studentEnv} onChange={handleChange} placeholder="Perkotaan, Desa..." className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
              <datalist id="lingkungan-options">
                <option value="Perkotaan (Urban)" />
                <option value="Pedesaan (Rural)" />
                <option value="Pesisir Pantai" />
                <option value="Pegunungan/Dataran Tinggi" />
                <option value="Kawasan Industri" />
              </datalist>
            </div>
          </div>
        </div>

        {/* Administrasi & Tanda Tangan */}
        <div className="space-y-4 border-t pt-4">
          <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Administrasi & Tanda Tangan</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Tempat Pembuatan</label>
              <input type="text" name="creationPlace" value={data.creationPlace} onChange={handleChange} placeholder="Contoh: Jakarta" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">NIP Guru</label>
              <input type="text" name="teacherNip" value={data.teacherNip} onChange={handleChange} placeholder="NIP Guru" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Nama Kepala Sekolah</label>
              <input type="text" name="principalName" value={data.principalName} onChange={handleChange} placeholder="Nama Kepala Sekolah" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">NIP Kepala Sekolah</label>
              <input type="text" name="principalNip" value={data.principalNip} onChange={handleChange} placeholder="NIP Kepala Sekolah" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
            </div>
          </div>
        </div>

        {/* Logo Kop Section */}
        <div className="space-y-4 border-t pt-4">
          <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Logo Kop Modul Ajar (Opsional)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Logo Sekolah (Kiri)</label>
              <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, "schoolLogo")} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
              {data.schoolLogo && <img src={data.schoolLogo} alt="Logo Sekolah" className="mt-2 h-16 object-contain" />}
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Logo Dinas (Kanan)</label>
              <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, "agencyLogo")} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
              {data.agencyLogo && <img src={data.agencyLogo} alt="Logo Dinas" className="mt-2 h-16 object-contain" />}
            </div>
          </div>

          {onReset && (
            <div className="pt-2 border-t border-slate-100">
              {confirmReset ? (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onReset();
                      setConfirmReset(false);
                    }}
                    className="flex-1 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-rose-100 flex items-center justify-center gap-1.5"
                  >
                    Ya, Reset Semua Data
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all"
                  >
                    Batal
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-slate-50 border border-slate-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 text-slate-600 rounded-xl text-xs font-bold transition-all cursor-pointer"
                >
                  <RotateCcw size={13} /> Reset & Mulai Baru
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
