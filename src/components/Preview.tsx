import React, { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Download, Share2, Printer, Palette, FileSpreadsheet, FileText, Copy, CheckCircle2 } from "lucide-react";
import { IdentityData } from "./IdentityForm";
import { motion } from "motion/react";
import { exportToExcel, exportToDoc } from "../lib/exportUtils";

interface PreviewProps {
  content: string;
  identity: IdentityData;
  type: "ATP" | "MODUL";
}

const THEMES = [
  { id: "clean", name: "Clean White", accent: "emerald", bg: "bg-white", pattern: "" },
  { id: "soft", name: "Soft Pastel", accent: "blue", bg: "bg-blue-50/30", pattern: "bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]" },
  { id: "nature", name: "Modern Nature", accent: "emerald", bg: "bg-emerald-50/50", pattern: "bg-[linear-gradient(45deg,#ecfdf5_25%,transparent_25%,transparent_50%,#ecfdf5_50%,#ecfdf5_75%,transparent_75%,transparent)] bg-[length:24px_24px]" },
  { id: "minimal", name: "Minimalist", accent: "slate", bg: "bg-slate-50", pattern: "" }
];

export const Preview: React.FC<PreviewProps> = ({ content, identity, type }) => {
  const [currentTheme, setCurrentTheme] = useState(THEMES[0]);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportDoc = () => {
    const filename = `${type}_${identity.subject}_${identity.class}`.replace(/\s+/g, '_');
    exportToDoc(content, identity, filename);
    setShowExportMenu(false);
  };

  const handleExportExcel = () => {
    const filename = `${type}_${identity.subject}_${identity.class}`.replace(/\s+/g, '_');
    exportToExcel(content, filename);
    setShowExportMenu(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 sticky top-4 z-10 bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-gray-200 shadow-sm no-print">
        <div className="flex items-center gap-3">
          <Palette size={20} className="text-gray-400" />
          <div className="flex gap-2">
            {THEMES.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setCurrentTheme(theme)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  currentTheme.id === theme.id
                    ? "bg-emerald-600 text-white shadow-sm scale-105"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {theme.name}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 relative">
          <button 
            onClick={handleCopy}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors tooltip flex items-center gap-2"
            title="Copy Text to Clipboard"
          >
            {copied ? <CheckCircle2 size={16} className="text-emerald-600" /> : <Copy size={16} />} 
          </button>
          
          <button 
            onClick={handlePrint}
            className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 transition-colors tooltip flex items-center gap-2"
            title="Print / Export to PDF"
          >
            <Printer size={16} /> 
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setShowExportMenu(!showExportMenu)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition-all shadow-md active:scale-95"
            >
              <Download size={18} />
              Simpan Dokumen
            </button>

            {showExportMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-20 animate-in fade-in zoom-in-95 duration-200">
                <button 
                  onClick={handleExportDoc}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 transition-colors text-left"
                >
                  <FileText className="text-blue-500" size={18} />
                  <span>Ekspor ke Word (DOC)</span>
                </button>
                  <button 
                    onClick={handleExportExcel}
                    className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-emerald-50 transition-colors text-left"
                  >
                    <FileSpreadsheet className="text-emerald-500" size={18} />
                    <span>Ekspor ke Excel (XLS)</span>
                  </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <motion.div
        layout
        className={`min-h-[1000px] w-full max-w-4xl mx-auto shadow-2xl rounded-sm border border-gray-200 overflow-hidden relative print-page ${currentTheme.bg}`}
      >
        <div className={`absolute inset-0 opacity-20 pointer-events-none ${currentTheme.pattern} no-print`} />
        
        <div className="relative p-12 md:p-16 print:p-0" ref={printRef}>
          {/* Cover Header for Preview - Hidden in Print if needed, but let's make it neat */}
          <div className="mb-10 text-center no-print">
            <h1 className="text-3xl font-display font-bold text-slate-800 uppercase tracking-widest border-b-4 border-emerald-600 inline-block pb-2 mb-4">
              PERANGKAT AJAR KURIKULUM 2025
            </h1>
            <p className="text-slate-500 font-medium italic">Pembelajaran Mendalam (Deep Learning) & Berbasis 6C</p>
          </div>

          <div className="bg-white border-2 border-slate-800 text-slate-900 mt-8">
            {/* KOP MODUL AJAR */}
            <div className="flex items-center justify-between p-6 border-b-2 border-slate-800">
              <div className="w-24 h-24 flex-shrink-0 flex items-center justify-center">
                {identity.schoolLogo ? (
                  <img src={identity.schoolLogo} alt="Logo Sekolah" className="max-h-full object-contain" />
                ) : (
                  <div className="w-full h-full border border-dashed border-gray-300 rounded flex items-center justify-center text-[10px] text-gray-400">Logo<br/>Sekolah</div>
                )}
              </div>
              
              <div className="flex-1 text-center px-4">
                <h3 className="text-sm font-semibold tracking-wider">PEMERINTAH DAERAH / YAYASAN</h3>
                <h2 className="text-xl font-bold uppercase mt-1">{identity.schoolName || "NAMA SEKOLAH"}</h2>
                <h1 className="text-2xl font-black uppercase mt-1">MODUL AJAR KURIKULUM 2025</h1>
              </div>

              <div className="w-24 h-24 flex-shrink-0 flex items-center justify-center">
                {identity.agencyLogo ? (
                  <img src={identity.agencyLogo} alt="Logo Dinas" className="max-h-full object-contain" />
                ) : (
                  <div className="w-full h-full border border-dashed border-gray-300 rounded flex items-center justify-center text-[10px] text-gray-400">Logo<br/>Dinas</div>
                )}
              </div>
            </div>

            {/* IDENTITAS TABLE SECTION */}
            <div className="grid grid-cols-[150px_1fr] border-b-2 border-slate-800">
              <div className="bg-slate-100 p-4 font-bold border-r-2 border-slate-800 flex items-center justify-center text-center">
                IDENTITAS
              </div>
              <div className="grid grid-cols-2">
                <div className="p-3 border-r border-slate-200 border-b">
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Nama Penyusun</span>
                  <span className="font-semibold">{identity.teacherName || "-"}</span>
                </div>
                <div className="p-3 border-b">
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Satuan Pendidikan</span>
                  <span className="font-semibold">{identity.schoolName || "-"}</span>
                </div>
                <div className="p-3 border-r border-slate-200 border-b">
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Mata Pelajaran</span>
                  <span className="font-semibold">{identity.subject || "-"}</span>
                </div>
                <div className="p-3 border-b">
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Fase / Kelas</span>
                  <span className="font-semibold">{identity.phase} / {identity.class}</span>
                </div>
                <div className="p-3 border-r border-slate-200">
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Alokasi Waktu</span>
                  <span className="font-semibold">{identity.duration}</span>
                </div>
                <div className="p-3">
                  <span className="block text-[10px] font-bold text-slate-500 uppercase">Model Pembelajaran</span>
                  <span className="font-semibold">{identity.model || "-"}</span>
                </div>
              </div>
            </div>

            {/* CONTENT START */}
            <div className="p-8 print:p-10 markdown-body prose-slate max-w-none min-h-[500px]">
              <ReactMarkdown>{content.replace(/\*\*\s*\*\*/g, "")}</ReactMarkdown>
            </div>

            {/* SIGNATURE SECTION */}
            <div className="p-10 mt-10 grid grid-cols-2 gap-20">
              <div className="text-center">
                <p className="mb-20">Mengetahui,<br/>Kepala Sekolah</p>
                <div className="border-b border-slate-800 w-40 mx-auto"></div>
                <p className="font-bold mt-2">{identity.principalName || "(....................................)"}</p>
                <p className="text-xs">NIP. {identity.principalNip || "...................................."}</p>
              </div>
              <div className="text-center">
                <p className="mb-2">
                  {identity.creationPlace || ".........."}, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
                <p className="mb-14">Guru Mata Pelajaran</p>
                <div className="border-b border-slate-800 w-40 mx-auto"></div>
                <p className="font-bold mt-2">{identity.teacherName || "(....................................)"}</p>
                <p className="text-xs">NIP. {identity.teacherNip || "...................................."}</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-12 pt-4 border-t flex justify-between items-center text-[10px] text-slate-400 font-mono no-print">
            <p>Generated by Guru AI Assistant • Standard 2025</p>
            <p>Verified for Deep Learning Framework</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
