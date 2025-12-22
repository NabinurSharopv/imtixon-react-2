import React, { useEffect, useState } from "react";
import api from "../services/api"; 
import { FiPlus, FiX, FiMoreHorizontal } from "react-icons/fi"; 

export default function Guruhlar() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  const [newGroup, setNewGroup] = useState({
    course_id: "", 
    teacher: "", 
    started_group: new Date().toISOString().split('T')[0]
  });

  const fetchGroups = async () => {
    try {
      setLoading(true);
      const response = await api.get('/group/get-all-group'); 
      const data = response.data?.data || response.data;
      
      // MA'LUMOTLARNI TEKSHIRISH UCHUN (F12 Console'da ko'ring)
      console.log("Backenddan kelgan ma'lumotlar:", data);

      if (Array.isArray(data)) {
        setGroups(data);
      }
    } catch (err) {
      setError("Ma'lumotlarni yuklashda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "Davom etmoqda";
    const date = new Date(dateString);
    if (isNaN(date)) return dateString; // Agar sana xato bo'lsa o'zini qaytaradi
    return date.toLocaleString('en-US', {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold font-sans">Guruhlar ro'yxati</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-[#1a1a1a] hover:bg-gray-800 border border-gray-700 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm transition"
        >
          <FiPlus /> Guruh Qo'shish
        </button>
      </div>

      {/* JADVAL */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-400 text-sm border-b border-gray-800 uppercase tracking-wider">
              <th className="p-4 font-medium">No</th>
              <th className="p-4 font-medium">Guruh nomi</th>
              <th className="p-4 font-medium">Ustoz</th>
              <th className="p-4 font-medium text-center">O'quvchilar soni</th>
              <th className="p-4 font-medium">Boshlanish vaqti</th>
              <th className="p-4 font-medium">Tugash vaqti</th>
              <th className="p-4 font-medium text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="text-[14px]">
            {loading ? (
              <tr><td colSpan="7" className="p-10 text-center text-gray-500 italic text-base">Yuklanmoqda...</td></tr>
            ) : groups.length === 0 ? (
              <tr><td colSpan="7" className="p-10 text-center text-gray-500 text-base">Guruhlar topilmadi</td></tr>
            ) : (
              groups.map((group, index) => (
                <tr key={group._id || index} className="border-b border-gray-900 hover:bg-white/[0.03] transition">
                  <td className="p-4 text-gray-500">{index + 1}</td>
                  
                  {/* GURUH NOMI QISMI - BU YERNI TO'G'IRLADIK */}
                  <td className="p-4 font-medium text-white">
                    {group.name || group.group_name || group.course_id?.name || group.course_id?.title || "Nomsiz guruh"}
                  </td>

                  {/* USTOZ QISMI */}
                  <td className="p-4 text-gray-300">
                    {typeof group.teacher === 'object' 
                      ? `${group.teacher?.first_name || ''} ${group.teacher?.last_name || ''}` 
                      : (group.teacher || "Belgilanmagan")}
                  </td>

                  {/* O'QUVCHILAR SONI */}
                  <td className="p-4 text-center text-gray-300">
                    {group.students_count || group.students?.length || 0}
                  </td>

                  <td className="p-4 text-gray-400">
                    {formatDate(group.started_group || group.work_date)}
                  </td>

                  <td className="p-4 text-gray-400">
                    {group.work_end ? formatDate(group.work_end) : "Davom etmoqda"}
                  </td>

                  <td className="p-4 text-right">
                    <button className="text-gray-600 hover:text-white transition">
                      <FiMoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {/* MODAL QISMI (O'zgarishsiz qoladi) */}
      {/* ... */}
    </div>
  );
}