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
  hoursPerWeek: string;
  weeksPerYearCount: string;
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

const splitCommas = (str: string): string[] => {
  const result: string[] = [];
  let current = "";
  let depth = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (char === '(') {
      depth++;
      current += char;
    } else if (char === ')') {
      depth = Math.max(0, depth - 1);
      current += char;
    } else if (char === ',' && depth === 0) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  if (current) {
    result.push(current.trim());
  }
  return result.filter(Boolean);
};

interface MultiCheckboxGroupProps {
  label: string;
  options: string[];
  value: string;
  onChange: (newValue: string) => void;
  placeholder?: string;
}

const MultiCheckboxGroup: React.FC<MultiCheckboxGroupProps> = ({ label, options, value, onChange, placeholder = "Ketik kustom & tekan Tambah..." }) => {
  const selectedValues = value ? Array.from(new Set(splitCommas(value))) : [];
  
  const handleToggle = (option: string) => {
    let nextValues: string[];
    // Compare ignore case or exact? Exact to prevent duplicates for same string but preserve case.
    if (selectedValues.includes(option)) {
      nextValues = selectedValues.filter(v => v !== option);
    } else {
      nextValues = [...selectedValues, option];
    }
    onChange(Array.from(new Set(nextValues)).join(", "));
  };

  const [customVal, setCustomVal] = useState("");

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customVal.trim();
    if (trimmed && !selectedValues.includes(trimmed)) {
      const nextValues = [...selectedValues, trimmed];
      onChange(Array.from(new Set(nextValues)).join(", "));
      setCustomVal("");
    }
  };

  const customOptions = Array.from(new Set(selectedValues.filter(val => !options.includes(val))));

  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-gray-700 block">{label}</label>
      <div className="flex flex-wrap gap-1.5 p-2 bg-gray-50 border border-gray-200 rounded-xl min-h-[50px]">
        {options.map((opt) => {
          const isChecked = selectedValues.includes(opt);
          return (
            <button
              type="button"
              key={opt}
              onClick={() => handleToggle(opt)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition-all duration-200 flex items-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                isChecked
                  ? "bg-emerald-50 border-emerald-300 text-emerald-700 shadow-sm"
                  : "bg-white border-gray-200 text-gray-600 hover:bg-gray-100"
              }`}
            >
              <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-colors ${
                isChecked ? "bg-emerald-600 border-emerald-600 text-white" : "bg-white border-gray-300"
              }`}>
                {isChecked && (
                  <svg className="w-2.5 h-2.5 stroke-[3] stroke-current animate-scale-in" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              {opt}
            </button>
          );
        })}
        {/* Render selected custom items not in the predefined list */}
        {customOptions.map((val) => (
          <button
            type="button"
            key={`custom-${val}`}
            onClick={() => handleToggle(val)}
            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border bg-emerald-50 border-emerald-300 text-emerald-700 shadow-sm flex items-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <div className="w-3.5 h-3.5 rounded border flex items-center justify-center bg-emerald-600 border-emerald-600 text-white">
              <svg className="w-2.5 h-2.5 stroke-[3] stroke-current" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            {val}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={customVal}
          onChange={(e) => setCustomVal(e.target.value)}
          placeholder={placeholder}
          className="flex-1 px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs outline-none focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-gray-400"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAddCustom(e);
            }
          }}
        />
        <button
          type="button"
          onClick={handleAddCustom}
          className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-all"
        >
          Tambah
        </button>
      </div>
    </div>
  );
};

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
            <input type="text" name="teacherName" value={data.teacherName || ""} onChange={handleChange} placeholder="Nama Guru" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <School size={14} className="text-gray-400" /> Nama Sekolah
            </label>
            <input type="text" name="schoolName" value={data.schoolName || ""} onChange={handleChange} placeholder="Nama Sekolah" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Jenjang</label>
            <select name="level" value={data.level || "SMA"} onChange={handleChange} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm">
              <option value="SD">SD</option>
              <option value="SMP">SMP</option>
              <option value="SMA">SMA</option>
              <option value="SMK">SMK</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Mapel</label>
            <input type="text" name="subject" value={data.subject || ""} onChange={handleChange} placeholder="Sosiologi" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Fase / Kelas</label>
            <div className="flex gap-2">
              <select name="phase" value={data.phase || "E"} onChange={handleChange} className="w-1/2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm">
                <option value="A">A</option><option value="B">B</option><option value="C">C</option><option value="D">D</option><option value="E">E</option><option value="F">F</option>
              </select>
              <select name="class" value={data.class || ""} onChange={handleChange} className="w-1/2 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm">
                <option value="" disabled>Kelas</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(num => (
                  <option key={num} value={num.toString()}>{num}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700">Semester</label>
            <select name="semester" value={data.semester || "Semester 1"} onChange={handleChange} className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm">
              <option value="Semester 1">Semester 1</option>
              <option value="Semester 2">Semester 2</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
              <Clock size={14} className="text-gray-400" /> Alokasi Waktu (per RPP)
            </label>
            <input type="text" name="duration" value={data.duration || ""} onChange={handleChange} placeholder="Contoh: 2 x 45 Menit" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
              <Clock size={14} className="text-emerald-500 animate-pulse" /> Jam per Minggu
            </label>
            <input type="text" name="hoursPerWeek" value={data.hoursPerWeek || ""} onChange={handleChange} placeholder="Contoh: 3 x 45 Menit" className="w-full px-3 py-2 bg-emerald-50/50 border border-emerald-200 focus:border-emerald-500 focus:bg-white rounded-lg text-sm font-medium" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
              <Calendar size={14} className="text-slate-400" /> Jml Pekan / Tahun <span className="text-[10px] text-gray-400 font-normal">(Opsional)</span>
            </label>
            <input type="text" name="weeksPerYearCount" value={data.weeksPerYearCount || ""} onChange={handleChange} placeholder="Contoh: 36 Pekan" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t pt-4">
          <div className="md:col-span-2">
            <MultiCheckboxGroup
              label="Model Pembelajaran"
              options={[
                "Problem Based Learning (PBL)",
                "Project Based Learning (PjBL)",
                "Inquiry Learning",
                "Discovery Learning",
                "Cooperative Learning",
                "Teaching at the Right Level (TaRL)",
                "Berdiferensiasi",
                "Flipped Classroom",
                "Blended Learning"
              ]}
              value={data.model}
              onChange={(val) => onChange({ ...data, model: val })}
              placeholder="Ketik model kustom & tekan Tambah..."
            />
          </div>
        </div>

        {/* Profil Murid Section */}
        <div className="space-y-4 border-t pt-4">
          <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Data Profil Murid</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <MultiCheckboxGroup
              label="Hobi/Minat"
              options={[
                "Olahraga (Sepak Bola, Basket, dll)",
                "Seni (Musik, Tari, Melukis)",
                "Teknologi & Game",
                "Membaca & Menulis",
                "Sains & Eksperimen"
              ]}
              value={data.studentHobbies}
              onChange={(val) => onChange({ ...data, studentHobbies: val })}
              placeholder="Tambah hobi kustom..."
            />
            <MultiCheckboxGroup
              label="Gaya Belajar"
              options={[
                "Visual (Melihat gambar, grafik, video)",
                "Auditori (Mendengar penjelasan, diskusi)",
                "Kinestetik (Praktik langsung, bergerak)",
                "Membaca/Menulis (Mencatat, membaca teks)"
              ]}
              value={data.learningStyles}
              onChange={(val) => onChange({ ...data, learningStyles: val })}
              placeholder="Tambah gaya kustom..."
            />
            <MultiCheckboxGroup
              label="Latar Belakang"
              options={[
                "Keluarga Petani/Pekebun",
                "Keluarga Nelayan/Pesisir",
                "Keluarga Pekerja Kantoran/Pabrik",
                "Keluarga Pedagang/Wiraswasta",
                "Latar Belakang Campuran"
              ]}
              value={data.studentBackground}
              onChange={(val) => onChange({ ...data, studentBackground: val })}
              placeholder="Tambah latar belakang..."
            />
            <MultiCheckboxGroup
              label="Lingkungan"
              options={[
                "Perkotaan (Urban)",
                "Pedesaan (Rural)",
                "Pesisir Pantai",
                "Pegunungan/Dataran Tinggi",
                "Kawasan Industri"
              ]}
              value={data.studentEnv}
              onChange={(val) => onChange({ ...data, studentEnv: val })}
              placeholder="Tambah lingkungan..."
            />
          </div>
        </div>

        {/* Administrasi & Tanda Tangan */}
        <div className="space-y-4 border-t pt-4">
          <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Administrasi & Tanda Tangan</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Tempat Pembuatan</label>
              <input type="text" name="creationPlace" value={data.creationPlace || ""} onChange={handleChange} placeholder="Contoh: Jakarta" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">NIP Guru</label>
              <input type="text" name="teacherNip" value={data.teacherNip || ""} onChange={handleChange} placeholder="NIP Guru" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">Nama Kepala Sekolah</label>
              <input type="text" name="principalName" value={data.principalName || ""} onChange={handleChange} placeholder="Nama Kepala Sekolah" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-gray-700">NIP Kepala Sekolah</label>
              <input type="text" name="principalNip" value={data.principalNip || ""} onChange={handleChange} placeholder="NIP Kepala Sekolah" className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm" />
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
