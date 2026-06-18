"use client";
import { useState, useEffect } from "react";
import { ShieldAlert, Users, DatabaseZap, Settings, ArrowLeft, Plus, Edit2, Trash2, X, CheckSquare } from "lucide-react";

type Role = "ADMIN" | "LEADER" | "EMPLOYEE" | "GUEST";
type UserAccount = {
  id: string;
  fullName: string;
  username: string;
  password?: string;
  role: Role;
  status: "ACTIVE" | "INACTIVE";
  allowedMenus: string[];
};

const MENU_OPTIONS = [
  { id: "dashboard", name: "Dashboard" },
  { id: "vanban-den", name: "Công văn đến" },
  { id: "vanban-di", name: "Công văn đi" },
  { id: "form-vanban", name: "Form văn bản" },
  { id: "luu-tru", name: "Lưu trữ hồ sơ" },
  { id: "con-dau", name: "Quản lý con dấu" },
  { id: "lich-cong-tac", name: "Lịch công tác" },
  { id: "giao-viec", name: "Giao việc & Đánh giá" },
  { id: "tra-cuu", name: "Tra cứu / Sửa" },
  { id: "lien-ket", name: "Liên kết" }
];

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<"HOME" | "USERS">("HOME");
  const [usersList, setUsersList] = useState<UserAccount[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserAccount | null>(null);

  // Fetch users from API
  useEffect(() => {
    fetch('/api/users').then(r => r.json()).then(data => {
      // parse allowedMenus if string
      const parsed = data.map((u: any) => ({
        ...u, 
        allowedMenus: typeof u.allowedMenus === 'string' ? JSON.parse(u.allowedMenus || '[]') : (u.allowedMenus || [])
      }));
      setUsersList(parsed);
    });
  }, []);

  const [formData, setFormData] = useState<Partial<UserAccount>>({ allowedMenus: [] });

  const cards = [
    { id: "USERS", title: "Quản lý Người Dùng", desc: "Thêm, sửa, xóa tài khoản và phân quyền Lãnh đạo, Chuyên viên.", icon: Users },
    { id: "BACKUP", title: "Sao lưu Dữ liệu", desc: "Backup thủ công hoặc tự động CSDL văn thư và file đính kèm.", icon: DatabaseZap },
    { id: "CONFIG", title: "Cấu hình Hệ thống", desc: "Cài đặt tham số chung, email thông báo và cấu hình máy chủ.", icon: Settings },
  ];

  const handleOpenModal = (user?: UserAccount) => {
    if (user) {
      setEditingUser(user);
      setFormData(user);
    } else {
      setEditingUser(null);
      setFormData({ role: "EMPLOYEE", status: "ACTIVE", allowedMenus: [] });
    }
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const isEditing = !!editingUser;
    const method = isEditing ? "PUT" : "POST";
    const body = { ...formData };
    if (editingUser) body.id = editingUser.id;
    else body.id = "u_" + Date.now();
    
    // Ensure allowedMenus is array
    if (!body.allowedMenus) body.allowedMenus = [];

    const res = await fetch('/api/users', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    
    if (res.ok) {
      const savedUser = await res.json();
      if (typeof savedUser.allowedMenus === 'string') {
        savedUser.allowedMenus = JSON.parse(savedUser.allowedMenus);
      }
      if (isEditing) {
        setUsersList(usersList.map(u => u.id === editingUser.id ? savedUser : u));
      } else {
        setUsersList([...usersList, savedUser]);
      }
      setIsModalOpen(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa tài khoản này?")) {
      const res = await fetch('/api/users', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      if (res.ok) {
        setUsersList(usersList.filter(u => u.id !== id));
      }
    }
  };

  const toggleMenu = (menuId: string) => {
    const current = formData.allowedMenus || [];
    if (current.includes(menuId)) {
      setFormData({ ...formData, allowedMenus: current.filter(m => m !== menuId) });
    } else {
      setFormData({ ...formData, allowedMenus: [...current, menuId] });
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-[calc(100vh-4rem)]">
      {activeTab === "HOME" ? (
        <>
          <header>
            <h1 className="text-3xl font-bold text-slate-800 tracking-tight flex items-center gap-3">
              <span className="w-3 h-8 rounded-full bg-red-500 inline-block shadow-sm"></span>
              Cài đặt Hệ thống
            </h1>
            <p className="text-slate-500 mt-1 pl-6">Quản trị phân quyền, thiết lập máy chủ và sao lưu dữ liệu.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {cards.map(card => {
              const Icon = card.icon;
              return (
                <div 
                  key={card.id}
                  onClick={() => card.id === "USERS" ? setActiveTab("USERS") : alert("Chức năng đang được phát triển")}
                  className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-red-200 hover:-translate-y-1 transition-all cursor-pointer group"
                >
                   <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mb-4 group-hover:bg-red-500 group-hover:text-white transition-colors">
                      <Icon size={28} />
                   </div>
                   <h3 className="text-xl font-bold text-slate-800 mb-2">{card.title}</h3>
                   <p className="text-sm text-slate-500">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <>
          <header className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-4">
              <button onClick={() => setActiveTab("HOME")} className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500">
                <ArrowLeft size={20} />
              </button>
              <h1 className="text-xl font-bold text-slate-800">Quản lý Người Dùng & Phân Quyền</h1>
            </div>
            <button 
              onClick={() => handleOpenModal()}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl transition-colors text-sm font-medium shadow-sm"
            >
              <Plus size={18} /> Thêm tài khoản
            </button>
          </header>

          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
             <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                   <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                      <tr>
                        <th className="p-4 font-semibold">Tài khoản</th>
                        <th className="p-4 font-semibold">Tên hiển thị</th>
                        <th className="p-4 font-semibold">Phân quyền</th>
                        <th className="p-4 font-semibold">Trạng thái</th>
                        <th className="p-4 font-semibold text-right">Thao tác</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                     {usersList.map(user => (
                       <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                         <td className="p-4 font-medium text-slate-800">@{user.username}</td>
                         <td className="p-4 text-slate-600">{user.fullName}</td>
                         <td className="p-4">
                            <span className={`px-2.5 py-1 text-xs font-bold rounded-lg border ${
                              user.role === "ADMIN" ? "bg-red-50 text-red-600 border-red-200" :
                              user.role === "LEADER" ? "bg-emerald-50 text-emerald-600 border-emerald-200" :
                              "bg-blue-50 text-blue-600 border-blue-200"
                            }`}>
                               {user.role}
                            </span>
                         </td>
                         <td className="p-4">
                            <span className={`px-2.5 py-1 text-xs font-medium rounded-lg ${
                              user.status === "ACTIVE" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"
                            }`}>
                              {user.status === "ACTIVE" ? "Hoạt động" : "Khóa"}
                            </span>
                         </td>
                         <td className="p-4 text-right flex justify-end gap-2">
                           <button onClick={() => handleOpenModal(user)} className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg"><Edit2 size={16} /></button>
                           {user.username !== 'Admin' && (
                             <button onClick={() => handleDelete(user.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 size={16} /></button>
                           )}
                         </td>
                       </tr>
                     ))}
                   </tbody>
                </table>
             </div>
          </div>
        </>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
           <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
             <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-slate-50">
               <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                 <ShieldAlert className="text-red-500" size={20} />
                 {editingUser ? "Sửa tài khoản" : "Tạo tài khoản mới"}
               </h2>
               <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-red-500 p-2 rounded-xl transition-colors"><X size={20} /></button>
             </div>
             
             <form onSubmit={handleSave} className="p-6 flex flex-col gap-4 overflow-y-auto">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Tên đăng nhập *</label>
                    <input 
                      required
                      type="text" 
                      value={formData.username || ""}
                      onChange={e => setFormData({...formData, username: e.target.value})}
                      disabled={formData.username === 'Admin'}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 outline-none disabled:bg-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Mật khẩu {editingUser ? "(Bỏ trống nếu không đổi)" : "*"}</label>
                    <input 
                      required={!editingUser}
                      type="password" 
                      value={formData.password || ""}
                      onChange={e => setFormData({...formData, password: e.target.value})}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Họ và tên hiển thị *</label>
                  <input 
                    required
                    type="text" 
                    value={formData.fullName || ""}
                    onChange={e => setFormData({...formData, fullName: e.target.value})}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Vai trò (Role)</label>
                    <select 
                      value={formData.role || "EMPLOYEE"}
                      onChange={e => setFormData({...formData, role: e.target.value as Role})}
                      disabled={formData.username === 'Admin'}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 outline-none disabled:bg-slate-100"
                    >
                      <option value="EMPLOYEE">Viên chức (Nhân viên)</option>
                      <option value="LEADER">Lãnh đạo Viện</option>
                      <option value="ADMIN">Quản trị hệ thống</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Trạng thái</label>
                    <select 
                      value={formData.status || "ACTIVE"}
                      onChange={e => setFormData({...formData, status: e.target.value as "ACTIVE"|"INACTIVE"})}
                      disabled={formData.username === 'Admin'}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-red-500 outline-none disabled:bg-slate-100"
                    >
                      <option value="ACTIVE">Đang hoạt động</option>
                      <option value="INACTIVE">Tạm khóa</option>
                    </select>
                  </div>
                </div>

                {formData.role === "EMPLOYEE" && (
                  <div className="mt-4 border-t border-slate-200 pt-4">
                    <label className="block text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                       <CheckSquare size={18} className="text-blue-500" />
                       Cấp quyền truy cập Menu (Dành riêng cho Viên chức)
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                       {MENU_OPTIONS.map(menu => (
                         <label key={menu.id} className="flex items-center gap-2 text-sm cursor-pointer hover:bg-slate-50 p-2 rounded-lg border border-transparent hover:border-slate-200 transition-colors">
                           <input 
                             type="checkbox" 
                             className="w-4 h-4 text-red-600 rounded"
                             checked={(formData.allowedMenus || []).includes(menu.id) || (formData.allowedMenus || []).includes("ALL")}
                             onChange={() => toggleMenu(menu.id)}
                           />
                           {menu.name}
                         </label>
                       ))}
                    </div>
                  </div>
                )}

                <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors">Hủy</button>
                  <button type="submit" className="px-5 py-2.5 bg-red-600 text-white font-medium hover:bg-red-700 rounded-xl transition-colors shadow-sm">Lưu thay đổi</button>
                </div>
             </form>
           </div>
        </div>
      )}
    </div>
  );
}
