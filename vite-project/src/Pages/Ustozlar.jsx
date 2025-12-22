import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Ustozlar() {
  const navigate = useNavigate();
  const [ustozlar, setUstozlar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Tokenni to'g'ri olish
  const getToken = () => {
    const token = localStorage.getItem("token");
    console.log("🔑 Tokenni olish:", token ? `${token.substring(0, 20)}...` : "Yo'q");
    return token;
  };

  // ================= TOKEN TEKSHIRISH =================
  const verifyToken = async () => {
    const token = getToken();
    if (!token) {
      setError("Token topilmadi. Login qiling.");
      navigate("/login");
      return false;
    }

    // Token formatini tekshirish
    if (!token.startsWith("eyJ") || token.split('.').length !== 3) {
      setError("Token noto'g'ri formatda. Qayta login qiling.");
      localStorage.removeItem("token");
      navigate("/login");
      return false;
    }

    return true;
  };

  // ================= FETCH USTOZLAR =================
  useEffect(() => {
    const fetchUstozlar = async () => {
      // Token borligini tekshirish
      const isValid = await verifyToken();
      if (!isValid) {
        setLoading(false);
        return;
      }

      const token = getToken();
      
      try {
        console.log("📡 Proxy orqali so'rov yuborilmoqda...");
        
        // PROXY orqali ishlatish - TO'G'RI USUL
        const res = await axios.get('/api/teacher/get-all-teachers', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        });

        console.log("✅ API javobi:", res.status, res.data);
        
        // Ma'lumotlarni tekshirish
        if (res.data && res.data.data) {
          setUstozlar(res.data.data);
          setError(null);
        } else {
          setUstozlar([]);
          setError("API dan noto'g'ri format qaytdi");
        }
        
      } catch (error) {
        console.error("❌ Xato:", error.response?.status || error.message);
        
        // 401 xatosini maxsus qayta ishlash
        if (error.response?.status === 401) {
          setError("401: Token eskirgan yoki noto'g'ri. Qayta login qiling.");
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          
          // 3 soniyadan keyin login sahifasiga yo'naltirish
          setTimeout(() => {
            navigate("/login");
          }, 3000);
        } 
        // 403 Forbidden
        else if (error.response?.status === 403) {
          setError("403: Sizda ustozlarni ko'rish huquqi yo'q.");
        }
        // Network/CORS xatosi
        else if (error.code === 'ERR_NETWORK') {
          setError("CORS xatosi: Serverda CORS sozlamalari yo'q.");
        }
        else {
          setError(`Xato: ${error.message}`);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUstozlar();
  }, [navigate]);

  // ================= REFRESH TOKEN =================
  const handleRefresh = () => {
    // Tokenni yangilash
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // ================= PROXY TEST =================
  const testProxyWithToken = async () => {
    const token = getToken();
    if (!token) {
      alert("Token yo'q");
      return;
    }

    try {
      const response = await fetch('/api/teacher/get-all-teachers', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log("Proxy test status:", response.status);
      console.log("Proxy test headers:", response.headers);
      
      if (response.ok) {
        const data = await response.json();
        console.log("Proxy orqali ma'lumot:", data);
        alert(`✅ Proxy ishlayapti! Status: ${response.status}`);
      } else {
        alert(`❌ Proxy xatosi: ${response.status} ${response.statusText}`);
      }
    } catch (err) {
      console.error("Proxy test xatosi:", err);
      alert("Proxy test xatosi: " + err.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold">Ustozlar yuklanmoqda...</h2>
          <p className="text-gray-400 mt-2">Iltimos, kuting</p>
          
          <div className="mt-6 space-y-3">
            <button
              onClick={testProxyWithToken}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg"
            >
              🔧 Proxy ni tekshirish
            </button>
            <button
              onClick={handleRefresh}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg ml-3"
            >
              🔄 Tokenni yangilash
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Ustozlar ro'yxati</h1>
          <p className="text-gray-400 text-sm">Jami: {ustozlar.length} ta ustoz</p>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={testProxyWithToken}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm"
          >
            🔧 Proxy Test
          </button>
          <button
            onClick={handleRefresh}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm"
          >
            🔄 Tokenni yangilash
          </button>
        </div>
      </div>

      {/* ERROR DISPLAY */}
      {error && (
        <div className="mb-6 p-4 bg-red-900/20 border border-red-700 rounded-lg">
          <div className="flex items-center">
            <span className="text-red-400 text-xl mr-3">⚠️</span>
            <div>
              <h3 className="font-semibold text-red-300">Xatolik</h3>
              <p className="text-red-200">{error}</p>
            </div>
          </div>
          
          <div className="mt-3 flex gap-2">
            <button
              onClick={handleRefresh}
              className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm"
            >
              Qayta login qilish
            </button>
            <button
              onClick={() => {
                console.log("Token:", getToken());
                console.log("User:", localStorage.getItem("user"));
              }}
              className="px-3 py-1 bg-gray-600 hover:bg-gray-700 rounded text-sm"
            >
              Ma'lumotlarni ko'rish
            </button>
          </div>
        </div>
      )}

      {/* TABLE */}
      <div className="overflow-x-auto rounded-lg border border-gray-800">
        <table className="min-w-full bg-gray-900">
          <thead className="bg-gray-800">
            <tr>
              <th className="p-4 text-left">#</th>
              <th className="p-4 text-left">Ism</th>
              <th className="p-4 text-left">Familiya</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Telefon</th>
              <th className="p-4 text-left">Holat</th>
            </tr>
          </thead>
          <tbody>
            {ustozlar.length === 0 ? (
              <tr>
                <td colSpan="6" className="p-8 text-center">
                  <div className="flex flex-col items-center">
                    <span className="text-4xl mb-2">📭</span>
                    <p className="text-gray-400">Ma'lumotlar topilmadi</p>
                    {error && (
                      <p className="text-gray-500 text-sm mt-1">{error}</p>
                    )}
                  </div>
                </td>
              </tr>
            ) : (
              ustozlar.map((ustoz, index) => (
                <tr key={ustoz.id || index} className="border-t border-gray-800 hover:bg-gray-800/30">
                  <td className="p-4">{index + 1}</td>
                  <td className="p-4 font-medium">{ustoz.first_name || "—"}</td>
                  <td className="p-4">{ustoz.last_name || "—"}</td>
                  <td className="p-4">
                    <a href={`mailto:${ustoz.email}`} className="text-blue-400 hover:text-blue-300">
                      {ustoz.email || "—"}
                    </a>
                  </td>
                  <td className="p-4 text-gray-300">{ustoz.phone || "—"}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      ustoz.status === 'active' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {ustoz.status === 'active' ? 'Faol' : 'Nofaol'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
} 