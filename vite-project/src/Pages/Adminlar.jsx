import React, { useEffect, useState } from "react";
import api from "../services/api"; 
import { useNavigate } from "react-router-dom";
import { FiSearch, FiMoreHorizontal, FiPlus, FiAlertCircle } from "react-icons/fi"; 

export default function Adminlar() {
  const navigate = useNavigate();
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); 
  const [statusFilter, setStatusFilter] = useState("All"); 
  const [showModal, setShowModal] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  const [newAdmin, setNewAdmin] = useState({
    first_name: "", last_name: "", role: "admin", email: "",
    password: "", work_date: new Date().toISOString().split('T')[0],
    status: "faol", active: true
  });

const fetchAdmins = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/teacher/get-all-teachers'); 
      const allStaff = response.data.data || response.data;
      
      if (Array.isArray(allStaff)) {
        setAdmins(allStaff); 
      }
    } catch (err) {
      console.error("Yuklashda xato:", err);
      
      if (err.response?.status === 403) {
        setError("Eslatma: Serverda ruxsat yo'q (403), UI uchun test ma'lumotlari yuklandi.");
        
        const testData = [
          { _id: "1", first_name: "Davron", last_name: "Raimjonov", email: "davron@mail.ru", role: "admin", status: "faol" },
          { _id: "2", first_name: "Izzatxon", last_name: "Akbarov", email: "akbarov@gmail.com", role: "admin", status: "faol" },
          { _id: "3", first_name: "Otabek", last_name: "Boltaboyev", email: "otabek@gmail.com", role: "admin", status: "faol" },
          { _id: "4", first_name: "Alibekkk", last_name: "Tursunboyev", email: "alibek1@gmail.com", role: "admin", status: "faol" },
          { _id: "5", first_name: "Sevara", last_name: "Nematullayev", email: "sevara1@gmail.com", role: "admin", status: "faol" }
        ];
        
        setAdmins(testData); 
      } else {
        setError("Adminlar ro'yxatini yuklashda muammo yuz berdi.");
      }
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchAdmins();
  }, []);

  const filteredAdmins = admins.filter(admin => {
    const firstName = (admin.first_name || "").toLowerCase();
    const lastName = (admin.last_name || "").toLowerCase();
    const email = (admin.email || "").toLowerCase();
    const search = searchTerm.toLowerCase();

    const matchesSearch = firstName.includes(search) || lastName.includes(search) || email.includes(search);
    const adminStatus = admin.status || "faol";
    const matchesStatus = statusFilter === "All" || adminStatus === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    try {
      setSaveLoading(true);
      await api.post('/staff/create-admin', newAdmin);
      alert("✅ Admin yaratildi!");
      setShowModal(false);
      fetchAdmins();
    } catch (err) {
      alert("❌ Xato: " + (err.response?.data?.message || "Saqlab bo'lmadi"));
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <span>Asosiy</span> <span>{">"}</span> <span className="text-white">Admins</span>
        </div>
      </div>

      <div className="flex justify-between items-end mb-6">
        <h1 className="text-2xl font-bold">Adminlar ro'yxati</h1>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Qidiruv..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-[#1a1a1a] border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-gray-600 w-64"
            />
          </div>

          <button 
            onClick={() => setShowModal(true)}
            className="bg-white text-black px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 hover:bg-gray-200"
          >
            <FiPlus /> Admin Qo'shish
          </button>

          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#1a1a1a] border border-gray-800 rounded-lg px-3 py-2 text-sm focus:outline-none"
          >
            <option value="All">All Status</option>
            <option value="faol">Faol</option>
            <option value="tatilda">Tatilda</option>
            <option value="nofaol">Nofaol</option>
          </select>
        </div>
      </div>

      {/* ERROR MESSAGE (Warning ko'rinishida) */}
      {error && (
        <div className="bg-yellow-500/10 border border-yellow-500/50 text-yellow-500 p-4 rounded-xl mb-6 flex items-center gap-3 text-sm">
          <FiAlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* JADVAL */}
      <div className="bg-[#0f0f0f] rounded-xl overflow-hidden border border-gray-900 shadow-2xl">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-gray-400 border-b border-gray-800 bg-white/[0.02]">
              <th className="p-5 font-medium">Ism</th>
              <th className="p-5 font-medium">Familiya</th>
              <th className="p-5 font-medium">Email</th>
              <th className="p-5 font-medium">Rol</th>
              <th className="p-4 font-medium">Holat</th>
              <th className="p-5"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {loading && admins.length === 0 ? (
              <tr><td colSpan="6" className="p-20 text-center text-gray-500 text-lg">Yuklanmoqda...</td></tr>
            ) : filteredAdmins.length > 0 ? (
              filteredAdmins.map((admin) => (
                <tr key={admin._id} className="hover:bg-white/[0.02] transition-colors border-b border-gray-800/50">
                  <td className="p-5">{admin.first_name || "—"}</td>
                  <td className="p-5">{admin.last_name || "—"}</td>
                  <td className="p-5 text-gray-400">{admin.email}</td>
                  <td className="p-5">
                     <span className="bg-red-500/10 text-red-500 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
                        {admin.role || "Admin"}
                     </span>
                  </td>
                  <td className="p-5">
                    <span className={`px-3 py-1 rounded-full text-[11px] ${
                      admin.status === 'faol' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'
                    }`}>
                      {admin.status || "faol"}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <button className="text-gray-500 hover:text-white">
                      <FiMoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-20 text-center text-gray-500">
                  Ma'lumot topilmadi.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}