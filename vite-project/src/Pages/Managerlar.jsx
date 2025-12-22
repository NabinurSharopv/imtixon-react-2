import React, { useEffect, useState } from "react";
import api from "../services/api"; // O'zingiz yozgan api.js
import { useNavigate } from "react-router-dom";

export default function Managerlar() {
  const navigate = useNavigate();
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Ma'lumotlarni serverdan yuklash
  useEffect(() => {
    const fetchManagers = async () => {
      try {
        setLoading(true);
        // Sizning Network logingizda shu endpoint ishladi:
        const response = await api.get('/teacher/get-all-teachers'); 

        // API javobi: { status: 200, data: [...] }
        if (response.data && response.data.data) {
          setManagers(response.data.data);
          console.log("Ma'lumotlar yuklandi:", response.data.data.length);
        } else {
          setManagers([]);
        }
      } catch (err) {
        console.error("Xato yuz berdi:", err);
        setError("Ma'lumotlarni yuklab bo'lmadi.");
      } finally {
        setLoading(false);
      }
    };

    fetchManagers();
  }, [navigate]);

  // Yuklanish holati (Spinner)
  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-blue-500">Managerlar</h1>
          <p className="text-gray-400 mt-1">Tizimdagi barcha managerlar ro'yxati</p>
        </div>
        <div className="bg-blue-600 px-4 py-2 rounded-lg font-semibold">
          Jami: {managers.length}
        </div>
      </div>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-500 p-4 rounded-lg mb-6">
          {error}
        </div>
      )}

      {/* JADVAL */}
      <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-800/50 text-gray-300 uppercase text-sm">
              <th className="p-4 border-b border-gray-800">#</th>
              <th className="p-4 border-b border-gray-800">Ism</th>
              <th className="p-4 border-b border-gray-800">Familiya</th>
              <th className="p-4 border-b border-gray-800">Email</th>
              <th className="p-4 border-b border-gray-800">ID</th>
            </tr>
          </thead>
          <tbody>
            {managers.length > 0 ? (
              managers.map((item, index) => (
                <tr 
                  key={item._id || index} 
                  className="border-b border-gray-800 hover:bg-gray-800/30 transition-colors"
                >
                  <td className="p-4 text-gray-500">{index + 1}</td>
                  <td className="p-4 font-semibold text-gray-200">{item.first_name}</td>
                  <td className="p-4 text-gray-300">{item.last_name}</td>
                  <td className="p-4 text-blue-400">{item.email}</td>
                  <td className="p-4 text-gray-600 text-xs font-mono">{item._id}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-12 text-center text-gray-500">
                  Managerlar topilmadi.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}