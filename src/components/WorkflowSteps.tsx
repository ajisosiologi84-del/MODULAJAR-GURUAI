import React, { useState, useEffect } from "react";
import { 
  Wand2, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Loader2, 
  Target, 
  Users, 
  Layout, 
  Zap, 
  Search, 
  Dna, 
  ClipboardList, 
  Table, 
  Sparkles,
  BookOpen,
  Download,
  FileText,
  FileSpreadsheet,
  Copy,
  Edit3,
  Save,
  XCircle
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { PROMPTS } from "../lib/prompts";
import { exportToExcel, exportToDoc } from "../lib/exportUtils";

interface WorkflowStepsProps {
  identity: any;
  currentStep: number;
  results: Record<number, string>;
  onUpdateResults: (step: number, content: string) => void;
  onSetStep: (step: number) => void;
  onSetFinalContent: (content: string) => void;
  onChangeIdentity: (data: any) => void;
}

const STEPS = [
  { id: 1, title: "CP ke Tujuan Pembelajaran", icon: Target, category: "Analisis" },
  { id: 2, title: "Alur Tujuan Pembelajaran", icon: ChevronRight, category: "Perancangan" },
  { id: 3, title: "Menentukan Kerangka Pembelajaran", icon: Layout, category: "Framework" },
  { id: 4, title: "Menentukan Pengalaman Belajar", icon: Zap, category: "Aktivitas" },
  { id: 5, title: "Menentukan Asesmen", icon: ClipboardList, category: "Evaluasi" },
  { id: 6, title: "Menentukan Rubrik", icon: Table, category: "Dokumen" },
  { id: 7, title: "Merancang Asesmen Awal", icon: Search, category: "Evaluasi" },
  { id: 8, title: "Merancang Pembelajaran Diferensiasi", icon: Dna, category: "Inklusi" },
  { id: 9, title: "Asesmen Formatif & Sumatif", icon: ClipboardList, category: "Evaluasi" },
  { id: 10, title: "Finalisasi Modul Ajar", icon: Sparkles, category: "Output" },
];

// Helper function for local authentic Capaian Pembelajaran (CP)
const getLocalCP = (subject: string, phase: string, className: string, level: string): string => {
  const s = subject.toLowerCase().trim();
  const p = phase.toUpperCase().trim();
  
  if (s.includes("sosiologi")) {
    if (p === "E") {
      return "Pada akhir fase E, peserta didik mampu memahami konsep-konsep dasar sosiologi seperti interaksi sosial, lembaga sosial, sosialisasi, penyimpangan sosial, dan keberagaman di masyarakat. Peserta didik juga mampu melakukan penelitian sosial sederhana dengan memilih topik yang relevan, mengumpulkan data melalui wawancara, observasi, atau kuesioner, serta menarik kesimpulan yang logis untuk memecahkan masalah sosial di lingkungan sekitar secara kreatif dan kritis.";
    }
    return "Pada akhir fase F, peserta didik mampu menganalisis berbagai fenomena sosial di masyarakat, meliputi kelompok sosial, permasalahan sosial, globalisasi, ketimpangan sosial, integrasi, reintegrasi, dan konflik sosial. Peserta didik mampu melakukan penelitian sosial mendalam secara kolaboratif, menerapkan pemikiran sosiologis untuk mengadvokasi inklusi sosial, serta merancang solusi transformatif terhadap ketimpangan dan perubahan sosial demi mewujudkan keadilan sosial.";
  }
  
  if (s.includes("informatika") || s.includes("komputer")) {
    if (p === "E") {
      return "Pada akhir fase E, peserta didik mampu memahami peran informatika dalam kehidupan, berinteraksi dengan sistem komputer dan jaringan, memecahkan masalah menggunakan berpikir komputasional secara logis, serta merancang rancangan algoritma dan pemrograman prosedural sederhana. Peserta didik juga mampu menganalisis dampak sosial informatika, mengelola dan menganalisis data bervolume sedang, serta menghasilkan karya kreatif digital.";
    }
    if (p === "D") {
      return "Pada akhir fase D, peserta didik mampu menerapkan berpikir komputasional untuk memecahkan persoalan sehari-hari, menggunakan aplikasi perkantoran, memahami cara kerja komputer dan konektivitas internet, memproses data dengan bantuan perangkat lunak, serta merancang algoritma pemrograman visual sederhana secara aktif.";
    }
    return "Pada akhir fase F, peserta didik mampu memecahkan masalah kompleks berlandaskan berpikir komputasional tingkat lanjut, mengembangkan sistem perangkat keras dan lunak terintegrasi, menganalisis keamanan jaringan, memodelkan basis data terstruktur, serta merekayasa perangkat lunak berskala menengah dengan mematuhi prinsip etika digital.";
  }
  
  if (s.includes("matematika") || s.includes("mtk") || s.includes("math")) {
    if (p === "E") {
      return "Pada akhir fase E, peserta didik dapat menggeneralisasi sifat-sifat operasi bilangan berpangkat (eksponen) dan logaritma, serta menggunakan barisan dan deret (aritmetika dan geometri). Peserta didik dapat menyelesaikan masalah yang berkaitan dengan sistem persamaan linear tiga variabel dan sistem pertidaksamaan linear dua variabel. Mereka dapat menginterpretasi ekspresi eksponensial dan menyelesaikan persamaan kuadrat serta fungsi kuadrat.";
    }
    if (p === "F") {
      return "Pada akhir fase F, peserta didik dapat melakukan operasi aljabar pada matriks dan menerapkannya dalam transformasi geometri. Mereka dapat memodelkan fenomena dengan fungsi trigonometri, lingkaran, dan polinomial. Peserta didik juga dapat menerapkan konsep kalkulus (limit, turunan, integral) pada situasi nyata, serta mengolah data statistik dan merancang peluang kejadian majemuk.";
    }
    if (p === "D") {
      return "Pada akhir fase D, peserta didik dapat menyelesaikan masalah konstanta, variabel, operasi aljabar, persamaan dan pertidaksamaan linear satu variabel, rasio proporsional, serta mengukur luas dan volume bangun ruang. Mereka dapat memahami prinsip dasar peluang dan statistika sederhana.";
    }
    return `Pada akhir fase ${p}, peserta didik mampu memahami konsep dasar matematika, relasi fungsi, pemecahan masalah numerik, penalaran logis dinamis, dan pengolahan data kontekstual yang selaras dengan Kurikulum Merdeka.`;
  }
  
  if (s.includes("indonesia") || s.includes("bahasa indo")) {
    if (p === "E") {
      return "Pada akhir fase E, peserta didik memiliki kemampuan berbahasa untuk berkomunikasi dan bernalar sesuai dengan tujuan, konteks sosial-akademis, dan alur kognitif. Peserta didik mampu memahami, mengolah, dan menginterpretasi teks laporan hasil observasi, eksposisi, anekdot, hikayat, dan negosiasi. Peserta didik mampu menyajikan gagasan dan argumen yang logis secara lisan maupun tertulis dengan runtut.";
    }
    if (p === "F") {
      return "Pada akhir fase F, peserta didik memiliki kemampuan berbahasa untuk berkomunikasi secara kreatif, kritis, dan efektif untuk berbagai tujuan ilmiah dan sosial. Peserta didik mampu menganalisis, menilai, dan mengapresiasi teks novel, puisi, esai, kritik sastra, drama, dan karya ilmiah. Peserta didik mampu menulis berbagai jenis karya tulis dengan kosa kata yang kaya, struktur paragraf yang kohesif, serta ejaan yang benar.";
    }
    return "Pada akhir fase " + p + ", peserta didik mampu membaca, memahami, mengapresiasi, dan mengkritisi ragam jenis teks sastra maupun non-sastra guna memperkuat keterampilan bernalar kritis, komunikasi yang efektif, serta kreativitas lisan.";
  }

  if (s.includes("inggris") || s.includes("english")) {
    if (p === "E") {
      return "By the end of Phase E, students use English to communicate with teachers, peers and others in a range of settings and for a range of purposes. They read and respond to multiple types of texts, such as narrative, descriptive, exposition, and recount texts. They write and present cooperative projects using structured grammar and vocabulary suitable for their age and interest level.";
    }
    if (p === "F") {
      return "By the end of Phase F, students read, write and respond to a wide range of English texts with higher levels of cognitive demand and complexity (such as hortatory, discussion, explanation). They produce descriptive, narrative, and analytical ideas fluently, ensuring active comprehension, sound arguments, and cross-cultural communication fluency.";
    }
    return "By the end of Phase " + p + ", students are expected to engage actively in daily English discussions, understand core messages of descriptive and instructional texts, and craft structured short paragraphs with correct vocabulary usage.";
  }

  if (s.includes("ipa") || s.includes("sains") || s.includes("fisika") || s.includes("kimia") || s.includes("biologi")) {
    if (p === "E") {
      return "Pada akhir fase E, peserta didik memiliki kemampuan untuk memahami hakikat ilmu sains dan proses penemuan ilmiah, serta memahami konsep dasar makhluk hidup dan lingkungannya, zat dan perubahannya, energi alternatif, bumi dan antariksa. Peserta didik mampu melakukan penyelidikan ilmiah mandiri, mengumpulkan data eksperimen, menganalisis hubungan sebab-akibat, serta mengomunikasikan hasil riset sederhana.";
    }
    return "Pada akhir fase " + p + ", peserta didik memiliki pemahaman sains tingkat lanjut (Fisika/Kimia/Biologi) secara integratif. Mereka mampu merancang hipotesis ilmiah, menguji variabel penelitian terkendali, dan menyusun sintesis teoretis kritis untuk memecahkan tantangan teknologi atau lingkungan secara berkelanjutan.";
  }

  if (s.includes("ips") || s.includes("sejarah") || s.includes("geografi") || s.includes("ekonomi")) {
    if (p === "E") {
      return "Pada akhir fase E, peserta didik memiliki kemampuan untuk memahami keterkaitan konsep manusia, ruang, dan waktu dalam dinamika historis dan sosiologis. Peserta didik dapat menganalisis kondisi geografis lokal, sirkulasi ekonomi mikro, relasi sosial kemasyarakatan, serta mengaplikasikan literasi spasial dan finansial dalam kehidupan nyata.";
    }
    return "Pada akhir fase " + p + ", peserta didik mampu berpikir kritis analitis tentang isu-isu global, sejarah komparatif, analisis spasial kewilayahan, perekonomian makro, dan isu sosiokultural serta menyusun solusi pemecahan masalah sosial makro yang inklusif.";
  }

  return `Pada akhir fase ${p} (Kelas ${className}), peserta didik pada mata pelajaran ${subject} di tingkat ${level} diharapkan mampu menguasai kompetensi dasar, konsep utama, serta keterampilan berpikir tingkat tinggi (HOTS) yang selaras dengan perkembangan usianya berdasarkan standar Kurikulum Merdeka BSKAP No. 032/H/KR/2024. Peserta didik dapat menganalisis persoalan nyata, melakukan eksplorasi kontekstual, memecahkan masalah secara mandiri maupun kolaboratif, serta mengekspresikan pemahaman mereka melalui proyek atau karya kreatif yang mencerminkan Profil Pelajar Pancasila secara berkelanjutan.`;
};

export const WorkflowSteps: React.FC<WorkflowStepsProps> = ({ 
  identity, 
  currentStep, 
  results, 
  onUpdateResults, 
  onSetStep,
  onSetFinalContent,
  onChangeIdentity
}) => {
  const [loading, setLoading] = useState(false);
  const [cpInput, setCpInput] = useState("");
  
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState("");
  const [copied, setCopied] = useState(false);

  const [activePrompt, setActivePrompt] = useState("");
  const [promptCopied, setPromptCopied] = useState(false);

  // Subtabs for dynamic steps
  const [rubrikSubTab, setRubrikSubTab] = useState<'part1' | 'part2'>('part1');
  const [awalSubTab, setAwalSubTab] = useState<'nonKognitif' | 'kognitifMateri' | 'kognitifKompetensi'>('nonKognitif');
  const [formatifSumatifSubTab, setFormatifSumatifSubTab] = useState<'formatif' | 'sumatif'>('formatif');

  // Auto-generate or reset prompt view on step change
  useEffect(() => {
    setEditContent(results[currentStep] || "");
    setIsEditing(false);
    setActivePrompt(""); // Reset active prompt to force user to click the elegant "Build Prompt" button
  }, [currentStep, results]);

  const hasMissingFields = !identity.subject || !identity.phase || !identity.class || !identity.teacherName || !identity.schoolName || (currentStep >= 2 && !identity.topic);

  const getPromptText = (): string => {
    switch(currentStep) {
      case 1: 
        return PROMPTS.STEP_1_CP_TO_TP(identity, cpInput || results[1] || "(Tempel atau Ambil CP otomatis)"); 
      case 2: 
        return PROMPTS.STEP_2_ATP(identity); 
      case 3: 
        return PROMPTS.STEP_3_KERANGKA(identity); 
      case 4: 
        return PROMPTS.STEP_4_PENGALAMAN(identity); 
      case 5: 
        return PROMPTS.STEP_5_ASESMEN(identity); 
      case 6: 
        return rubrikSubTab === 'part1' ? PROMPTS.STEP_6_RUBRIK_PART1(identity) : PROMPTS.STEP_6_RUBRIK_PART2(identity); 
      case 7: 
        if (awalSubTab === 'nonKognitif') return PROMPTS.STEP_7_AWAL_NON_KOGNITIF(identity);
        if (awalSubTab === 'kognitifMateri') return PROMPTS.STEP_7_AWAL_KOGNITIF_MATERI(identity);
        return PROMPTS.STEP_7_AWAL_KOGNITIF_KOMPETENSI(identity);
      case 8: 
        return PROMPTS.STEP_8_DIFERENSIASI(identity); 
      case 9: 
        return formatifSumatifSubTab === 'formatif' ? PROMPTS.STEP_9_FORMATIF(identity) : PROMPTS.STEP_9_SUMATIF(identity); 
      case 10: 
        const allContext = Object.entries(results)
          .filter(([k]) => parseInt(k) < 10 && results[parseInt(k)])
          .map(([k, v]) => `LANGKAH ${k} - ${STEPS[parseInt(k) - 1].title}:\n${v}`)
          .join("\n\n");
        return PROMPTS.STEP_10_FINAL(identity, allContext || "(Hasil Langkah 1-9 Belum Diisi)"); 
      default: 
        return "";
    }
  };

  useEffect(() => {
    if (activePrompt) {
      setActivePrompt(getPromptText());
    }
  }, [rubrikSubTab, awalSubTab, formatifSumatifSubTab]);

  const generateStep = () => {
    if (hasMissingFields) return;
    setLoading(true);
    
    // Simulate real calculations for a tiny bit to give professional, customized feel
    setTimeout(() => {
      const generated = getPromptText();
      setActivePrompt(generated);
      setLoading(false);
    }, 400);
  };

  const fetchCPContent = () => {
    if (!identity.subject) {
      alert("Harap isi Mata Pelajaran di Identitas terlebih dahulu!");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const pText = getLocalCP(identity.subject, identity.phase, identity.class, identity.level);
      setCpInput(pText);
      setLoading(false);
    }, 350);
  };

  const handleCopyPrompt = () => {
    const text = getPromptText();
    navigator.clipboard.writeText(text);
    setPromptCopied(true);
    setTimeout(() => setPromptCopied(false), 2000);
  };

  const handleCopy = () => {
    if (results[currentStep]) {
      navigator.clipboard.writeText(results[currentStep]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSaveEdit = () => {
    onUpdateResults(currentStep, editContent);
    setIsEditing(false);
    if (currentStep === 10) {
      onSetFinalContent(editContent);
    }
  };

  return (
    <div className="space-y-6">
      {/* ProgressBar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-sm overflow-x-auto">
        <div className="flex items-center justify-between min-w-[800px] px-4">
          {STEPS.map((step) => (
            <div 
              key={step.id} 
              className="flex flex-col items-center relative group cursor-pointer"
              onClick={() => step.id <= currentStep && onSetStep(step.id)}
            >
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                ${currentStep === step.id ? "bg-emerald-600 text-white ring-4 ring-emerald-100 scale-110" : 
                  results[step.id] ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-400"}
              `}>
                {results[step.id] ? <CheckCircle2 size={20} /> : <step.icon size={20} />}
              </div>
              <span className={`text-[10px] mt-2 font-bold uppercase tracking-tighter ${currentStep === step.id ? "text-emerald-700" : "text-slate-400"}`}>
                Langkah {step.id}
              </span>
              {step.id < 10 && (
                <div className={`absolute left-full top-5 w-full h-[2px] -z-10 bg-slate-100 min-w-[40px] ${results[step.id] ? "bg-emerald-200" : ""}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
              {React.createElement(STEPS[currentStep-1].icon, { size: 24 })}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{STEPS[currentStep-1].title}</h3>
              <p className="text-xs text-slate-400 font-mono uppercase tracking-wider mt-0.5">Langkah {currentStep} dari 10 • {STEPS[currentStep-1].category}</p>
            </div>
          </div>

          <p className="text-sm text-slate-500 leading-relaxed">
            {currentStep === 1 ? "Tempelkan Capaian Pembelajaran (CP) Anda di sini untuk dianalisis menjadi Tujuan Pembelajaran." : 
             `Proses ini menggunakan data dari langkah sebelumnya untuk membangun ${STEPS[currentStep-1].title.toLowerCase()} yang berkualitas.`}
          </p>

          {currentStep >= 2 && (
            <div className="p-4 border border-emerald-200 bg-emerald-50 rounded-xl space-y-2">
              <label className="text-sm font-bold text-emerald-800">
                Tujuan Pembelajaran (TP) Khusus Modul Ini
              </label>
              <p className="text-[11px] text-emerald-700 leading-relaxed">
                Untuk menyusun modul secara spesifik, silakan <b>salin 1 Tujuan Pembelajaran (TP)</b> yang diperoleh dari AI pada langkah sebelumnya, kemudian tempelkan di kotak di bawah ini.
              </p>
              <textarea 
                className="w-full h-24 p-3 bg-white border border-emerald-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="Tempel Tujuan Pembelajaran (TP) pilihan Anda dari AI di sini..."
                value={identity.topic || ""}
                onChange={(e) => onChangeIdentity({ ...identity, topic: e.target.value })}
              />
            </div>
          )}
          
          {currentStep === 1 && (
            <div className="space-y-4">
              <button
                onClick={fetchCPContent}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-bold border border-emerald-100 hover:bg-emerald-100 transition-all"
              >
                <Sparkles size={14} /> Ambil CP Otomatis (BSKAP 2024/2025)
              </button>
              <textarea 
                className="w-full h-40 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 outline-none"
                placeholder="Atau tempel Capaian Pembelajaran (CP) secara manual di sini..."
                value={cpInput || ""}
                onChange={(e) => setCpInput(e.target.value)}
              />
            </div>
          )}

          {hasMissingFields ? (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-2 text-slate-800">
              <div className="flex gap-2 text-amber-800 font-bold text-xs items-center">
                <span>⚠️ Harap Lengkapi Identitas</span>
              </div>
              <p className="text-[11px] text-amber-700 leading-relaxed">
                Lengkapi kolom berikut di panel sebelah kiri untuk menyusun prompt secara otomatis:
              </p>
              <ul className="list-disc pl-4 text-[10px] text-amber-800 space-y-0.5">
                {!identity.teacherName && <li>Nama Guru</li>}
                {!identity.schoolName && <li>Sekolah/Instansi</li>}
                {!identity.subject && <li>Mata Pelajaran</li>}
                {!identity.phase && <li>Fase</li>}
                {!identity.class && <li>Kelas</li>}
                {currentStep >= 2 && !identity.topic && (
                  <li className="font-bold text-amber-900">
                    Tujuan Pembelajaran (TP) Terpilih
                  </li>
                )}
              </ul>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Optional sub-tabs depending on current step */}
              {currentStep === 6 && (
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Pilihan Sub-Sinyal Rubrik:</label>
                  <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-1">
                    <button
                      onClick={() => setRubrikSubTab('part1')}
                      className={`flex-1 py-2 text-center text-xs font-bold rounded-xl transition-all cursor-pointer ${rubrikSubTab === 'part1' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      1. Tentukan Kriteria Rubrik
                    </button>
                    <button
                      onClick={() => setRubrikSubTab('part2')}
                      className={`flex-1 py-2 text-center text-xs font-bold rounded-xl transition-all cursor-pointer ${rubrikSubTab === 'part2' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      2. Rancang Rubrik Lengkap (4 Level)
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 7 && (
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Jenis Asesmen Awal:</label>
                  <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-1 overflow-x-auto scrollbar-none">
                    <button
                      onClick={() => setAwalSubTab('nonKognitif')}
                      className={`flex-1 min-w-[120px] py-2 text-center text-[10px] font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${awalSubTab === 'nonKognitif' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      A. Non-Kognitif
                    </button>
                    <button
                      onClick={() => setAwalSubTab('kognitifMateri')}
                      className={`flex-1 min-w-[130px] py-2 text-center text-[10px] font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${awalSubTab === 'kognitifMateri' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      B. Kognitif - Materi
                    </button>
                    <button
                      onClick={() => setAwalSubTab('kognitifKompetensi')}
                      className={`flex-1 min-w-[140px] py-2 text-center text-[10px] font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${awalSubTab === 'kognitifKompetensi' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      C. Kognitif - Kompetensi
                    </button>
                  </div>
                </div>
              )}

              {currentStep === 9 && (
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Fokus Penilaian:</label>
                  <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-1">
                    <button
                      onClick={() => setFormatifSumatifSubTab('formatif')}
                      className={`flex-1 py-2 text-center text-xs font-bold rounded-xl transition-all cursor-pointer ${formatifSumatifSubTab === 'formatif' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      Asesmen Formatif (Aktivitas & Ide)
                    </button>
                    <button
                      onClick={() => setFormatifSumatifSubTab('sumatif')}
                      className={`flex-1 py-2 text-center text-xs font-bold rounded-xl transition-all cursor-pointer ${formatifSumatifSubTab === 'sumatif' ? 'bg-white text-emerald-800 shadow-sm' : 'text-slate-600 hover:text-slate-800'}`}
                    >
                      Asesmen Sumatif (Kinerja & Ide)
                    </button>
                  </div>
                </div>
              )}

              <button
                onClick={generateStep}
                disabled={loading}
                className="w-full h-12 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-100"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Wand2 size={18} />}
                Rancang Prompt {STEPS[currentStep-1].category}
              </button>

              {activePrompt && (
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <div className="p-4 bg-slate-900 text-slate-200 rounded-2xl border border-slate-800 space-y-3">
                    <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                      <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-400 font-bold">
                        {currentStep === 10 ? "🔥 MEGA PROMPT FINAL" : `📋 PROMPT LANGKAH ${currentStep}`}
                      </span>
                      <button
                        onClick={handleCopyPrompt}
                        className="text-[10px] flex items-center gap-1.5 text-slate-400 hover:text-white transition-all bg-slate-800 hover:bg-slate-700 px-2.5 py-1 rounded font-medium"
                      >
                        {promptCopied ? (
                          <>
                            <CheckCircle2 size={11} className="text-emerald-400" />
                            <span className="text-emerald-400">Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={11} />
                            <span>Salin Prompt</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-xs overflow-y-auto max-h-48 font-mono whitespace-pre-wrap leading-relaxed select-all scrollbar-thin">
                      {activePrompt}
                    </pre>
                  </div>

                  <div className="flex flex-wrap gap-3 items-center text-xs text-slate-500 font-medium select-none bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-slate-400">Jalankan di AI pilihan Anda: </span>
                    <a 
                      href="https://chatgpt.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-emerald-600 hover:text-emerald-700 underline font-semibold transition-colors"
                    >
                      ChatGPT ↗
                    </a>
                    <span className="text-slate-300">•</span>
                    <a 
                      href="https://gemini.google.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-emerald-600 hover:text-emerald-700 underline font-semibold transition-colors"
                    >
                      Gemini AI ↗
                    </a>
                    <span className="text-slate-300">•</span>
                    <a 
                      href="https://claude.ai" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-emerald-600 hover:text-emerald-700 underline font-semibold transition-colors"
                    >
                      Claude ↗
                    </a>
                  </div>

                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 space-y-2">
                    <label className="text-sm font-bold text-emerald-800 block">
                      📥 Tempel Hasil Tanggapan AI di Sini:
                    </label>
                    <p className="text-[11px] text-emerald-600 leading-snug">
                      Modul ajar lengkap Anda akan terakumulasi otomatis saat Anda menempelkan hasil dari AI eksternal ke dalam kotak ini.
                    </p>
                    <textarea
                      className="w-full h-32 p-3 bg-white border border-emerald-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500 outline-none resize-y"
                      placeholder="Tempel tanggapan utuh dari AI di sini..."
                      value={results[currentStep] || ""}
                      onChange={(e) => {
                        onUpdateResults(currentStep, e.target.value);
                        if (currentStep === 10) {
                          onSetFinalContent(e.target.value);
                        }
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex justify-between items-center pt-6 border-t border-slate-100">
            <button 
              onClick={() => currentStep > 1 && onSetStep(currentStep - 1)}
              disabled={currentStep === 1}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 disabled:opacity-50 disabled:hover:bg-slate-100 transition-all font-sans"
            >
              <ChevronLeft size={16} /> Sebelumnya
            </button>
            <span className="text-xs text-slate-400 font-medium">
              Langkah {currentStep} dari 10
            </span>
            <button 
              onClick={() => currentStep < 10 && onSetStep(currentStep + 1)}
              disabled={currentStep === 10}
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-emerald-600 bg-emerald-50 rounded-xl hover:bg-emerald-100 disabled:opacity-50 disabled:hover:bg-emerald-50 transition-all font-sans"
            >
              Lanjut <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
