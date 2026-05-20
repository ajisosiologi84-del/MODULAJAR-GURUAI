import React, { useState, useEffect } from "react";
import { 
  Lock, 
  User, 
  ShieldCheck, 
  UserPlus, 
  Trash2, 
  Edit3, 
  Key, 
  X, 
  Plus, 
  UserCheck, 
  LogOut,
  Settings,
  Shield,
  Eye,
  EyeOff
} from "lucide-react";
import { UserAccount } from "../types/auth";

// Default seed users
const DEFAULT_USERS: UserAccount[] = [
  {
    id: "admin-sosiologi",
    username: "admin",
    name: "Administrator Guru AI",
    role: "admin",
    password: "adminpaijo",
    createdAt: new Date().toISOString()
  },
  {
    id: "guru-smp",
    username: "guru",
    name: "Guru Pengguna Pertama",
    role: "user",
    password: "guru123",
    createdAt: new Date().toISOString()
  }
];

// Helper to load accounts from LocalStorage
export const getStoredUsers = (): UserAccount[] => {
  const data = localStorage.getItem("gurutools_users");
  if (!data) {
    localStorage.setItem("gurutools_users", JSON.stringify(DEFAULT_USERS));
    return DEFAULT_USERS;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return DEFAULT_USERS;
  }
};

// Helper to save accounts to LocalStorage
export const saveStoredUsers = (users: UserAccount[]) => {
  localStorage.setItem("gurutools_users", JSON.stringify(users));
};

// ---------------- LOGIN SCREEN COMPONENT ----------------
interface LoginProps {
  onLoginSuccess: (user: UserAccount) => void;
}

export const LoginScreen: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password) {
      setError("Username dan password wajib diisi!");
      return;
    }

    const users = getStoredUsers();
    const foundUser = users.find(
      u => u.username.toLowerCase() === username.trim().toLowerCase()
    );

    if (!foundUser) {
      setError("Username tidak ditemukan.");
      return;
    }

    if (foundUser.password !== password) {
      setError("Username atau password salah.");
      return;
    }

    // Login successful
    onLoginSuccess(foundUser);
  };

  return (
    <div className="fixed inset-0 bg-slate-900 flex items-center justify-center p-4 z-50 overflow-y-auto">
      {/* Decorative background elements */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-emerald-500/10 to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-emerald-600/5 rounded-full blur-3xl pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-teal-600/5 rounded-full blur-3xl pointer-events-none animate-pulse delay-1000" />

      <div className="bg-white w-full max-w-md rounded-3xl border border-slate-200/80 shadow-2xl overflow-hidden p-8 space-y-6 relative z-10">
        <div className="text-center space-y-2">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
            <Shield size={28} className="stroke-[2]" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Guru AI</h2>
            <p className="text-xs text-slate-400 font-medium">Masuk untuk Menyusun Perangkat Ajar</p>
          </div>
        </div>

        {error && (
          <div className="p-3.5 bg-rose-50 border border-rose-100 rounded-xl text-xs font-semibold text-rose-600">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Username</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 pointer-events-none">
                <User size={16} />
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username Anda..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium text-slate-800"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 pointer-events-none">
                <Lock size={16} />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono text-slate-800"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-sm transition-all shadow-md shadow-emerald-100 flex items-center justify-center gap-2 cursor-pointer mt-2"
          >
            <UserCheck size={16} /> Masuk Sekarang
          </button>
        </form>
      </div>
    </div>
  );
};


// ---------------- ADMIN PANEL CONTROL MODAL ----------------
interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  currentAdmin: UserAccount;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ isOpen, onClose, currentAdmin }) => {
  const [users, setUsers] = useState<UserAccount[]>([]);
  const [editingUser, setEditingUser] = useState<UserAccount | null>(null);
  
  // States for adding user or editing password
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [selectedUserForPassword, setSelectedUserForPassword] = useState<UserAccount | null>(null);

  // Form inputs
  const [formName, setFormName] = useState("");
  const [formUsername, setFormUsername] = useState("");
  const [formRole, setFormRole] = useState<"admin" | "user">("user");
  const [formPassword, setFormPassword] = useState("");
  const [formError, setFormError] = useState("");

  const [newPasswordValue, setNewPasswordValue] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    if (isOpen) {
      setUsers(getStoredUsers());
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const refreshUsers = () => {
    const fresh = getStoredUsers();
    setUsers(fresh);
  };

  const handleDeleteUser = (id: string, username: string) => {
    if (username.toLowerCase() === "admin") {
      alert("Akun admin utama tidak boleh dihapus.");
      return;
    }
    if (id === currentAdmin.id) {
      alert("Anda sedang mengaktifkan akun ini, silakan hapus menggunakan akun admin yang lainnya.");
      return;
    }
    
    if (window.confirm(`Apakah Anda yakin ingin menghapus user "${username}"?`)) {
      const updated = users.filter(u => u.id !== id);
      saveStoredUsers(updated);
      setUsers(updated);
    }
  };

  const handleOpenAdd = () => {
    setFormName("");
    setFormUsername("");
    setFormRole("user");
    setFormPassword("");
    setFormError("");
    setEditingUser(null);
    setShowAddModal(true);
  };

  const handleOpenEdit = (user: UserAccount) => {
    setFormName(user.name);
    setFormUsername(user.username);
    setFormRole(user.role);
    setFormPassword(""); // Don't expose password or set as placeholder
    setFormError("");
    setEditingUser(user);
    setShowAddModal(true);
  };

  const handleOpenChangePassword = (user: UserAccount) => {
    setSelectedUserForPassword(user);
    setNewPasswordValue("");
    setPasswordError("");
    setShowPasswordModal(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    const name = formName.trim();
    const uname = formUsername.trim().toLowerCase();

    if (!name || !uname) {
      setFormError("Nama Lengkap dan Username wajib diisi!");
      return;
    }

    if (!editingUser && !formPassword) {
      setFormError("Password wajib diisi untuk akun baru!");
      return;
    }

    let allUsers = getStoredUsers();

    // Check duplicate username
    const exists = allUsers.some(
      u => u.username.toLowerCase() === uname && (!editingUser || u.id !== editingUser.id)
    );

    if (exists) {
      setFormError(`Username "${uname}" telah terdaftar!`);
      return;
    }

    if (editingUser) {
      // Edit mode
      const updated = allUsers.map(u => {
        if (u.id === editingUser.id) {
          return {
            ...u,
            name,
            username: uname,
            role: formRole
          };
        }
        return u;
      });
      saveStoredUsers(updated);
    } else {
      // Add mode
      const newUser: UserAccount = {
        id: "user_" + Math.random().toString(36).substring(2, 9),
        username: uname,
        name,
        role: formRole,
        password: formPassword,
        createdAt: new Date().toISOString()
      };
      saveStoredUsers([...allUsers, newUser]);
    }

    refreshUsers();
    setShowAddModal(false);
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");

    if (!newPasswordValue.trim()) {
      setPasswordError("Password baru tidak boleh kosong.");
      return;
    }

    if (selectedUserForPassword) {
      let allUsers = getStoredUsers();
      const updated = allUsers.map(u => {
        if (u.id === selectedUserForPassword.id) {
          return {
            ...u,
            password: newPasswordValue.trim()
          };
        }
        return u;
      });
      saveStoredUsers(updated);
      refreshUsers();
      setShowPasswordModal(false);
      alert(`Password untuk "${selectedUserForPassword.name}" berhasil diperbarui.`);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white w-full max-w-4xl rounded-3xl border border-slate-200 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-base">Kelola Keamanan & Akun User</h3>
              <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Halaman Administrator</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content body */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          <div className="flex justify-between items-center bg-emerald-50 border border-emerald-100 p-4 rounded-2xl gap-4">
            <p className="text-[11px] text-emerald-800 leading-relaxed font-semibold">
              Sebagai Administrator, Anda memiliki akses penuh untuk mendaftarkan Guru baru, mengedit nama/peran, mereset password, serta menghapus akses akun yang sudah tidak aktif.
            </p>
            <button
              onClick={handleOpenAdd}
              className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold px-4 py-2.5 shadow-sm transition-all flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <UserPlus size={14} /> Tambah User Baru
            </button>
          </div>

          <div className="overflow-x-auto border border-slate-100 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="p-3 text-[11px] font-bold text-slate-500 uppercase font-mono">Nama Lengkap</th>
                  <th className="p-3 text-[11px] font-bold text-slate-500 uppercase font-mono">Username</th>
                  <th className="p-3 text-[11px] font-bold text-slate-500 uppercase font-mono">Hak Akses</th>
                  <th className="p-3 text-[11px] font-bold text-slate-500 uppercase font-mono">Password Aktif</th>
                  <th className="p-3 text-[11px] font-bold text-slate-500 uppercase font-mono text-center">Aksi / Operasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-3">
                      <div className="font-semibold text-slate-800">{u.name}</div>
                      <div className="text-[10px] text-slate-400">Terdaftar pada: {new Date(u.createdAt).toLocaleDateString("id-ID")}</div>
                    </td>
                    <td className="p-3 font-mono text-xs">{u.username}</td>
                    <td className="p-3">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        u.role === "admin" ? "bg-rose-50 text-rose-600 border border-rose-100" : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                      }`}>
                        {u.role === "admin" ? "🛠️ Admin" : "🧑‍🏫 User"}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-xs select-all text-slate-500">
                      {u.password || "••••••••"}
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex justify-center items-center gap-2">
                        <button
                          onClick={() => handleOpenEdit(u)}
                          className="p-1.5 text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors border border-transparent hover:border-emerald-100"
                          title="Edit Info User"
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => handleOpenChangePassword(u)}
                          className="p-1.5 text-slate-600 hover:text-amber-700 hover:bg-amber-50 rounded-lg transition-colors border border-transparent hover:border-amber-100"
                          title="Ganti Password"
                        >
                          <Key size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteUser(u.id, u.username)}
                          disabled={u.username.toLowerCase() === "admin" || u.id === currentAdmin.id}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
                          title="Hapus Akun"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-bold transition-all"
          >
            Selesai
          </button>
        </div>

        {/* --- INNER MODAL 1: ADD / EDIT USER --- */}
        {showAddModal && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                <span className="font-bold text-slate-800 text-sm">
                  {editingUser ? "📝 Edit Akun User" : "👤 Tambah Akun User"}
                </span>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={16} />
                </button>
              </div>
              <form onSubmit={handleSaveUser} className="p-5 space-y-4">
                {formError && (
                  <div className="p-3 bg-rose-50 border border-rose-100 text-[11px] font-bold text-rose-600 rounded-xl">
                    ⚠️ {formError}
                  </div>
                )}
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Nama Lengkap</label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Misal: Ahmad Fauzi, S.Pd."
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Username</label>
                  <input
                    type="text"
                    value={formUsername}
                    onChange={(e) => setFormUsername(e.target.value)}
                    placeholder="Misal: ahmad_fauzi"
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Hak Akses / Peran</label>
                  <select
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value as "admin" | "user")}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                  >
                    <option value="user">🧑‍🏫 Guru (User Biasa)</option>
                    <option value="admin">🛠️ Administrator</option>
                  </select>
                </div>

                {!editingUser && (
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Password Awal</label>
                    <input
                      type="text"
                      value={formPassword}
                      onChange={(e) => setFormPassword(e.target.value)}
                      placeholder="Masukkan sandi default..."
                      className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                      required
                    />
                  </div>
                )}

                <div className="flex gap-2 pt-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-all"
                  >
                    Simpan User
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* --- INNER MODAL 2: RESET PASSWORD --- */}
        {showPasswordModal && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                <span className="font-bold text-slate-800 text-sm">🔑 Ganti Password Akun</span>
                <button onClick={() => setShowPasswordModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X size={16} />
                </button>
              </div>
              <form onSubmit={handleSavePassword} className="p-5 space-y-4">
                <div className="p-3 bg-amber-50 border border-amber-100 text-[10px] text-amber-800 rounded-xl font-medium leading-relaxed">
                  Ganti password untuk user: <b>{selectedUserForPassword?.name}</b> (@{selectedUserForPassword?.username})
                </div>

                {passwordError && (
                  <div className="p-2.5 bg-rose-50 border border-rose-100 text-xs font-bold text-rose-600 rounded-lg">
                    ⚠️ {passwordError}
                  </div>
                )}

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Password Baru</label>
                  <input
                    type="text"
                    value={newPasswordValue}
                    onChange={(e) => setNewPasswordValue(e.target.value)}
                    placeholder="Masukkan sandi baru..."
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:bg-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono"
                    required
                    autoFocus
                  />
                </div>

                <div className="flex gap-2 pt-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowPasswordModal(false)}
                    className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-xl transition-all"
                  >
                    Perbarui Password
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
