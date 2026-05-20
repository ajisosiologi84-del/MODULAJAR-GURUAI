import React, { useState } from "react";
import { 
  Sparkles, 
  Eye, 
  GraduationCap,
  Menu,
  X,
  ChevronRight,
  Info,
  Zap,
  Settings,
  LogOut
} from "lucide-react";
import { IdentityForm, IdentityData } from "./components/IdentityForm";
import { WorkflowSteps } from "./components/WorkflowSteps";
import { Preview } from "./components/Preview";
import { motion, AnimatePresence } from "motion/react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { UserAccount } from "./types/auth";
import { LoginScreen, AdminPanel } from "./components/Auth";

type TabType = "WORKFLOW" | "PREVIEW";

export default function App() {
  const [currentUser, setCurrentUser] = useLocalStorage<UserAccount | null>("gurutools_currentUser", null);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [activeTab, setActiveTab] = useLocalStorage<TabType>("gurutools_activeTab", "WORKFLOW");
  const [identity, setIdentity] = useLocalStorage<IdentityData>("gurutools_identity", {
    teacherName: "",
    schoolName: "",
    level: "SMA",
    subject: "",
    phase: "E",
    class: "10",
    semester: "Semester 1",
    duration: "2 x 45 Menit",
    hoursPerWeek: "3 x 45 Menit",
    weeksPerYearCount: "36 Pekan",
    topic: "",
    model: "",
    studentHobbies: "",
    studentBackground: "",
    learningStyles: "",
    studentEnv: "",
    creationPlace: "",
    teacherNip: "",
    principalName: "",
    principalNip: "",
  });
  
  const [currentContent, setCurrentContent] = useLocalStorage("gurutools_currentContent", "");
  const [cumulativeResults, setCumulativeResults] = useLocalStorage<Record<number, string>>("gurutools_results", {});
  const [currentStep, setCurrentStep] = useLocalStorage("gurutools_currentStep", 1);
  const [showIdentity, setShowIdentity] = useState(true);

  const handleUpdateResults = (step: number, content: string) => {
    setCumulativeResults(prev => ({ ...prev, [step]: content }));
  };

  const handleSetFinalContent = (content: string) => {
    setCurrentContent(content);
    setActiveTab("PREVIEW");
  };

  const handleReset = () => {
    setIdentity({
      teacherName: "",
      schoolName: "",
      level: "SMA",
      subject: "",
      phase: "E",
      class: "10",
      semester: "Semester 1",
      duration: "2 x 45 Menit",
      hoursPerWeek: "3 x 45 Menit",
      weeksPerYearCount: "36 Pekan",
      topic: "",
      model: "",
      studentHobbies: "",
      studentBackground: "",
      learningStyles: "",
      studentEnv: "",
      creationPlace: "",
      teacherNip: "",
      principalName: "",
      principalNip: "",
      schoolLogo: undefined,
      agencyLogo: undefined,
    });
    setCumulativeResults({});
    setCurrentStep(1);
    setCurrentContent("");
    setActiveTab("WORKFLOW");
  };

  if (!currentUser) {
    return <LoginScreen onLoginSuccess={setCurrentUser} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      <div className="md:hidden bg-white border-b px-4 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white">
            <GraduationCap size={18} />
          </div>
          <span className="font-display font-bold text-slate-800">Guru AI</span>
        </div>
        <div className="flex items-center gap-1">
          {currentUser.role === "admin" && (
            <button
              onClick={() => setIsAdminPanelOpen(true)}
              className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
              title="Kelola User"
            >
              <Settings size={18} />
            </button>
          )}
          <button
            onClick={() => {
              setCurrentUser(null);
              handleReset();
            }}
            className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors mr-1"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
          <button 
            onClick={() => setShowIdentity(!showIdentity)}
            className="p-2 bg-slate-100 rounded-lg text-slate-600"
          >
            {showIdentity ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {showIdentity && (
          <motion.aside 
            initial={{ x: -400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -400, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-full md:w-80 lg:w-96 bg-white border-r border-slate-200 h-[calc(100vh-60px)] md:h-screen overflow-y-auto custom-scrollbar md:sticky top-0 z-40 p-4 lg:p-6 flex flex-col no-print"
          >
            <div className="hidden md:flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                <GraduationCap size={24} />
              </div>
              <div>
                <h1 className="font-display font-bold text-xl text-slate-800 leading-none">Guru AI</h1>
                <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest font-mono">Curriculum Assistant</p>
              </div>
            </div>

            <div className="mb-6 p-4 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 font-extrabold flex items-center justify-center text-xs uppercase">
                  {currentUser.username[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-800 text-xs truncate leading-snug">{currentUser.name}</h4>
                  <p className="text-[10px] text-slate-500 font-medium truncate">@{currentUser.username} • <span className="font-bold text-emerald-600 uppercase text-[9px]">{currentUser.role === "admin" ? "🛠️ Admin" : "🧑‍🏫 Guru"}</span></p>
                </div>
              </div>
              <div className="flex gap-2">
                {currentUser.role === "admin" && (
                  <button
                    onClick={() => setIsAdminPanelOpen(true)}
                    className="flex-1 py-1.5 px-3 bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600 rounded-lg text-[10px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Settings size={12} /> Kelola User
                  </button>
                )}
                <button
                  onClick={() => {
                    setCurrentUser(null);
                    handleReset();
                  }}
                  className="py-1.5 px-3 bg-rose-50 border border-rose-100/50 hover:bg-rose-100 text-rose-600 rounded-lg text-[10px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer min-w-[70px]"
                  title="Logout"
                >
                  <LogOut size={12} /> Logout
                </button>
              </div>
            </div>

            <div className="flex-1">
              <IdentityForm data={identity} onChange={setIdentity} onReset={handleReset} />

              <div className="mt-8 p-4 bg-emerald-50 rounded-xl border border-emerald-100 flex gap-3">
                <Info className="flex-shrink-0 text-emerald-600" size={18} />
                <p className="text-xs text-emerald-800 leading-relaxed">
                  Lengkapi identitas di atas agar hasil output perangkat ajar Anda lebih akurat dan profesional.
                </p>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-slate-100 text-[10px] text-slate-400 text-center uppercase tracking-widest font-mono">
              Designed for Deep Learning 6C
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <main className="flex-1 p-4 lg:p-8 overflow-y-auto print:p-0">
        <header className="max-w-5xl mx-auto mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6 no-print">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm uppercase tracking-wider mb-2">
              <Sparkles size={16} />
              AI Studio Wizard v2.0
            </div>
            <h2 className="text-3xl font-display font-bold text-slate-900">
              {activeTab === "WORKFLOW" ? "10 Langkah Perancangan" : "Pratinjau Dokumen"}
            </h2>
          </div>

          <nav className="flex bg-slate-200/50 p-1 rounded-xl gap-1">
            <button
              onClick={() => setActiveTab("WORKFLOW")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === "WORKFLOW"
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
              }`}
            >
              <Zap size={16} />
              <span className="hidden sm:inline">Langkah Kerja</span>
            </button>
            <button
              onClick={() => setActiveTab("PREVIEW")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === "PREVIEW"
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
              }`}
            >
              <Eye size={16} />
              <span className="hidden sm:inline">Pratinjau</span>
            </button>
          </nav>
        </header>

        <div className="max-w-5xl mx-auto">
          {activeTab === "WORKFLOW" && (
            <WorkflowSteps 
              identity={identity} 
              currentStep={currentStep} 
              results={cumulativeResults}
              onUpdateResults={handleUpdateResults}
              onSetStep={setCurrentStep}
              onSetFinalContent={handleSetFinalContent}
              onChangeIdentity={setIdentity}
            />
          )}

          {activeTab === "PREVIEW" && (
            currentContent ? (
              <Preview 
                content={currentContent} 
                identity={identity} 
                type="MODUL" 
              />
            ) : (
              <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-20 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mb-4">
                  <Eye size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Belum ada konten final</h3>
                <p className="text-slate-500 max-w-xs mb-6">
                  Silakan selesaikan Langkah 10 untuk menghasilkan Modul Ajar lengkap yang bisa dipratinjau.
                </p>
                <button 
                  onClick={() => setActiveTab("WORKFLOW")}
                  className="flex items-center gap-2 px-6 py-2 bg-emerald-600 text-white rounded-full font-bold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-100"
                >
                  Buka Langkah Kerja <ChevronRight size={18} />
                </button>
              </div>
            )
          )}
        </div>
      </main>

      {currentUser && (
        <AdminPanel 
          isOpen={isAdminPanelOpen} 
          onClose={() => setIsAdminPanelOpen(false)} 
          currentAdmin={currentUser} 
        />
      )}
    </div>
  );
}
