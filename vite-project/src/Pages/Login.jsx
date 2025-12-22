import { useState } from "react";
import api from "../services/api";

const Login = () => {
  const [email, setEmail] = useState("usern88@mail.ru");
  const [password, setPassword] = useState("12345678");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");


 const handleLogin = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const response = await api.post("/auth/sign-in", {
      email: email,
      password: password,
    });

    console.log("API javobi:", response.data);

    // API strukturangizga moslangan qism:
    const serverData = response.data.data; // Skrinshotingizda hamma ma'lumot 'data' ichida

    if (serverData && serverData.token) {
      // Tokenni saqlash
      localStorage.setItem("token", serverData.token);
      
      // User ma'lumotlarini saqlash (skrinshotda user ma'lumotlari ham 'data' ichida)
      // Agar 'data' ichida 'user' degan alohida obyekt bo'lmasa, serverData'ni o'zini saqlang
      const userToSave = serverData.user ? serverData.user : serverData;
      localStorage.setItem("user", JSON.stringify(userToSave));

      alert("✅ Login muvaffaqiyatli!");
      
      // MUHIM: navigate qilishdan oldin sahifani yangilash App.jsx dagi isAuth ni yangilaydi
      window.location.href = "/asosiy"; 
    } else {
      throw new Error("Token topilmadi!");
    }
  } catch (err) {
    console.error("Login xatosi:", err);
    setError(err.response?.data?.message || "Xatolik yuz berdi");
  } finally {
    setLoading(false);
  }
};

  const checkToken = () => {
    const token = localStorage.getItem("token");
    if (token) {
      alert(`Token mavjud: ${token.substring(0, 15)}...`); // Backtick to'g'irlandi
    } else {
      alert("Token mavjud emas!");
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center p-4 text-white">
      <div className="max-w-md w-full bg-gray-800 p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-6">CRM Tizimi</h1>
        
        {error && <div className="bg-red-500/20 border border-red-500 text-red-500 p-3 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-4">
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
            placeholder="Email"
          />
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500"
            placeholder="Parol"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-bold transition disabled:opacity-50"
          >
            {loading ? "Kirilmoqda..." : "Kirish"}
          </button>
        </form>

        <div className="flex gap-2 mt-4">
          <button onClick={checkToken} className="flex-1 text-xs bg-gray-600 p-2 rounded">Tokenni tekshirish</button>
          <button onClick={() => { setEmail("usern88@mail.ru"); setPassword("12345678"); }} className="flex-1 text-xs bg-gray-600 p-2 rounded">Test ma'lumotlar</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
