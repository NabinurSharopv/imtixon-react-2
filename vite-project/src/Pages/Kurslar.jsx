import React, { useEffect, useState } from "react";
import api from "../services/api"; 
import { FiPlus, FiTrash2, FiEdit3, FiMinusCircle, FiX } from "react-icons/fi"; 

// MUHIM: 'export default' bo'lishi shart!
export default function Kurslar() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  
  const [newCourse, setNewCourse] = useState({ name: "" });
  const [newCategory, setNewCategory] = useState({ name: "" });
  const [saveLoading, setSaveLoading] = useState(false);

  // 1. Kurslarni yuklash
  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await api.get('/course/get-courses'); 
      const data = response.data?.data || response.data;
      if (Array.isArray(data)) {
        setCourses(data);
      }
    } catch (err) {
      console.error(err);
      setError("Kurslarni yuklashda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  // 2. Yangi kurs yaratish
  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      setSaveLoading(true);
      await api.post('/course/create-course', newCourse);
      setShowCourseModal(false);
      setNewCourse({ name: "" });
      fetchCourses();
    } catch (err) {
      alert("Xato: Kursni yaratib bo'lmadi");
    } finally {
      setSaveLoading(false);
    }
  };

  // 3. Yangi kategoriya yaratish
  const handleCreateCategory = async (e) => {
    e.preventDefault();
    try {
      setSaveLoading(true);
      await api.post('/course/create-category', newCategory);
      setShowCategoryModal(false);
      setNewCategory({ name: "" });
      alert("Kategoriya yaratildi!");
    } catch (err) {
      alert("Xato: Kategoriyani yaratib bo'lmadi");
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Kurslar Boshqaruvi</h1>
          <p className="text-gray-400 text-sm">O'quv kurslari va yo'nalishlari</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowCategoryModal(true)}
            className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm transition"
          >
            <FiPlus /> Kategoriya qo'shish
          </button>
          <button 
            onClick={() => setShowCourseModal(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm transition font-bold"
          >
            <FiPlus /> Yangi Kurs
          </button>
        </div>
      </div>

      {error && <p className="text-red-500 mb-4 bg-red-500/10 p-3 rounded-lg border border-red-500/50">{error}</p>}

      {/* JADVAL */}
      <div className="bg-[#0f0f0f] rounded-xl border border-gray-900 overflow-hidden shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-400 text-xs uppercase border-b border-gray-800 tracking-wider">
              <th className="p-5 font-bold">#</th>
              <th className="p-5 font-bold">Kurs Nomi</th>
              <th className="p-5 font-bold">Kategoriya</th>
              <th className="p-5 font-bold text-center">Status</th>
              <th className="p-5 font-bold text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {loading ? (
              <tr><td colSpan="5" className="p-10 text-center text-emerald-500 italic text-lg">Yuklanmoqda...</td></tr>
            ) : courses.length === 0 ? (
              <tr><td colSpan="5" className="p-10 text-center text-gray-500">Hozircha kurslar qo'shilmagan</td></tr>
            ) : (
              courses.map((course, index) => (
                <tr key={course._id || index} className="border-b border-gray-900 hover:bg-white/[0.02] transition">
                  <td className="p-5 text-gray-500">{index + 1}</td>
                  
                  {/* KURS NOMI (Obyekt xatosini oldini olish uchun) */}
                  <td className="p-5 font-medium text-white text-base">
                    {typeof course.name === 'object' ? (course.name?.name || course.name?.title) : course.name}
                  </td>

                  {/* KATEGORIYA (Obyekt xatosini oldini olish uchun) */}
                  <td className="p-5 text-gray-400">
                    {typeof course.category_id === 'object' ? course.category_id?.name : (course.category_id || "Asosiy")}
                  </td>

                  <td className="p-5 text-center">
                    <span className="bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded text-[10px] font-bold uppercase">Faol</span>
                  </td>

                  <td className="p-5 text-right flex justify-end gap-3 text-gray-500">
                    <button className="hover:text-emerald-500 transition"><FiEdit3 size={18} /></button>
                    <button className="hover:text-blue-400 transition" title="Muzlatish"><FiMinusCircle size={18} /></button>
                    <button className="hover:text-red-500 transition"><FiTrash2 size={18} /></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* KURS QO'SHISH MODAL */}
      {showCourseModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#121212] border border-gray-800 p-8 rounded-2xl w-full max-w-md shadow-2xl relative">
            <button onClick={() => setShowCourseModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white"><FiX size={24}/></button>
            <h2 className="text-2xl font-bold mb-6 text-emerald-500">Yangi Kurs</h2>
            <form onSubmit={handleCreateCourse} className="space-y-4">
              <input 
                type="text" value={newCourse.name} required placeholder="Kurs nomi"
                className="w-full bg-[#1a1a1a] border border-gray-800 p-3 rounded-lg text-white outline-none focus:border-emerald-500"
                onChange={(e) => setNewCourse({ name: e.target.value })}
              />
              <button 
                type="submit" disabled={saveLoading}
                className="w-full bg-emerald-600 py-3 rounded-lg font-bold hover:bg-emerald-700 transition"
              >
                {saveLoading ? "Saqlanmoqda..." : "Kursni Saqlash"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* KATEGORIYA QO'SHISH MODAL */}
      {showCategoryModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#121212] border border-gray-800 p-8 rounded-2xl w-full max-w-md shadow-2xl relative">
            <button onClick={() => setShowCategoryModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white"><FiX size={24}/></button>
            <h2 className="text-2xl font-bold mb-6 text-blue-400">Yangi Kategoriya</h2>
            <form onSubmit={handleCreateCategory} className="space-y-4">
              <input 
                type="text" value={newCategory.name} required placeholder="Kategoriya nomi"
                className="w-full bg-[#1a1a1a] border border-gray-800 p-3 rounded-lg text-white outline-none focus:border-blue-500"
                onChange={(e) => setNewCategory({ name: e.target.value })}
              />
              <button 
                type="submit" disabled={saveLoading}
                className="w-full bg-blue-600 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
              >
                {saveLoading ? "Saqlanmoqda..." : "Kategoriyani Saqlash"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}