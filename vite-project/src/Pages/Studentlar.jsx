import React, { useEffect, useState } from "react";
import api from "../services/api"; // O'zingizning api.js faylingiz
import { useNavigate } from "react-router-dom";

export default function Studentlar() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  // Yangi student state'i (Siz yuborgan strukturaga mos)
  const [newStudent, setNewStudent] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    groups: [{ group: "" }] // Guruh ID joyi
  });

  // 1. Studentlarni yuklash
  const fetchStudents = async () => {
    try {
      setLoading(true);
      // Taxminiy GET endpoint: /student/get-all-students
      const response = await api.get('/student/get-all-students'); 
      const data = response.data.data || response.data;
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Studentlarni yuklashda xato:", err);
      setError("Studentlar ro'yxatini yuklab bo'lmadi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // 2. Yangi student yaratish
  const handleCreateStudent = async (e) => {
    e.preventDefault();
    try {
      setSaveLoading(true);
      // Siz yuborgan POST endpoint: /student/create-student
      const response = await api.post('/student/create-student', newStudent);
      
      if (response.status === 200 || response.status === 201) {
        alert("✅ Student muvaffaqiyatli qo'shildi!");
        setShowModal(false);
        fetchStudents(); // Ro'yxatni yangilash
        setNewStudent({ first_name: "", last_name: "", phone: "", groups: [{ group: "" }] });
      }
    } catch (err) {
      alert("❌ Xato: " + (err.response?.data?.message || "Qo'shib bo'lmadi"));
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-yellow-500">Studentlar</h1>
          <p className="text-gray-400">O'quvchilarning umumiy ro'yxati</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-yellow-600 hover:bg-yellow-700 text-black px-6 py-2 rounded-lg font-bold transition"
        >
          + Yangi Student
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center p-10"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-500"></div></div>
      ) : (
        <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-800/50 text-gray-400 uppercase text-xs">
              <tr>
                <th className="p-4">#</th>
                <th className="p-4">F.I.SH</th>
                <th className="p-4">Telefon</th>
                <th className="p-4">ID</th>
              </tr>
            </thead>
            <tbody>
              {students.length > 0 ? (
                students.map((student, index) => (
                  <tr key={student._id || index} className="border-b border-gray-800 hover:bg-gray-800/30">
                    <td className="p-4 text-gray-500">{index + 1}</td>
                    <td className="p-4 font-semibold">{student.first_name} {student.last_name}</td>
                    <td className="p-4 text-gray-400">{student.phone || "—"}</td>
                    <td className="p-4 text-xs text-gray-600 font-mono">{student._id}</td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="4" className="p-10 text-center text-gray-600">Studentlar mavjud emas.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* MODAL OYNASI */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-700 p-8 rounded-2xl w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-yellow-500">Yangi Student</h2>
            <form onSubmit={handleCreateStudent} className="space-y-4">
              <input 
                type="text" placeholder="Ism" required
                className="w-full bg-gray-800 border border-gray-700 p-3 rounded-lg outline-none focus:border-yellow-500"
                onChange={(e) => setNewStudent({...newStudent, first_name: e.target.value})}
              />
              <input 
                type="text" placeholder="Familiya" required
                className="w-full bg-gray-800 border border-gray-700 p-3 rounded-lg outline-none focus:border-yellow-500"
                onChange={(e) => setNewStudent({...newStudent, last_name: e.target.value})}
              />
              <input 
                type="text" placeholder="Telefon (masalan: 998770444646)" required
                className="w-full bg-gray-800 border border-gray-700 p-3 rounded-lg outline-none focus:border-yellow-500"
                onChange={(e) => setNewStudent({...newStudent, phone: e.target.value})}
              />
              <input 
                type="text" placeholder="Guruh ID (Group Object ID)" required
                className="w-full bg-gray-800 border border-gray-700 p-3 rounded-lg outline-none focus:border-yellow-500"
                onChange={(e) => setNewStudent({
                  ...newStudent, 
                  groups: [{ group: e.target.value }] // Massiv ichida obyekt qilib saqlaymiz
                })}
              />
              
              <div className="flex gap-4 pt-4">
                <button type="submit" disabled={saveLoading} className="flex-1 bg-yellow-600 text-black p-3 rounded-lg font-bold">
                  {saveLoading ? "Saqlanmoqda..." : "Saqlash"}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 bg-gray-800 p-3 rounded-lg font-bold text-white">
                  Bekor qilish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}