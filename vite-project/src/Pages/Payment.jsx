import React, { useEffect, useState } from "react";
import api from "../services/api"; 
import { FiPlus, FiDollarSign, FiUser, FiCalendar, FiCreditCard, FiX, FiSearch } from "react-icons/fi"; 

export default function Payment() {
  const [debtors, setDebtors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);

  // Yangi to'lov formasi holati
  const [paymentData, setPaymentData] = useState({
    student_id: "",
    group_id: "",
    payment_price: "",
    month: new Date().toISOString().slice(0, 7), 
    method: "naqd",
    paidAt: new Date().toISOString().split('T')[0]
  });

  // 1. Qarzdorlarni yuklash
  const fetchDebtors = async () => {
    try {
      setLoading(true);
      setError(null);

      // Agar backendda ma'lumot bo'lmasa, dokumentatsiyadagi oyni ishlatamiz
      // Haqiqiy loyihada joriy oyni (new Date()...) ishlatish kerak
      const targetMonth = "2025-05"; 

      const response = await api.get(`/payment/get-debtors-student`, {
        params: { month: targetMonth }
      }); 
      
      const data = response.data?.data || response.data;
      if (Array.isArray(data)) {
        setDebtors(data);
      } else {
        setDebtors([]);
      }
    } catch (err) {
      console.error("Xato tafsiloti:", err.response?.data);
      setError(err.response?.data?.message || "Ma'lumot topilmadi yoki xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDebtors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2. To'lovni amalga oshirish
  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      setSaveLoading(true);
      const response = await api.post('/payment/payment-student', {
        ...paymentData,
        payment_price: Number(paymentData.payment_price)
      });
      
      if (response.status === 200 || response.status === 201) {
        alert("✅ To'lov muvaffaqiyatli qabul qilindi!");
        setShowModal(false);
        setPaymentData({
          student_id: "",
          group_id: "",
          payment_price: "",
          month: new Date().toISOString().slice(0, 7),
          method: "naqd",
          paidAt: new Date().toISOString().split('T')[0]
        });
        fetchDebtors();
      }
    } catch (err) {
      alert("❌ Xato: " + (err.response?.data?.message || "Xato yuz berdi"));
    } finally {
      setSaveLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2 text-emerald-500">
            <FiDollarSign /> To'lovlar va Qarzdorlik
          </h1>
          <p className="text-gray-400 text-sm">Talabalar to'lovlarini boshqarish</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition"
        >
          <FiPlus /> Yangi To'lov
        </button>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-xl mb-6 flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="text-white hover:text-red-500"><FiX /></button>
        </div>
      )}

      {/* JADVAL */}
      <div className="bg-[#0f0f0f] rounded-xl border border-gray-900 overflow-hidden">
        <div className="p-5 border-b border-gray-900 flex justify-between items-center">
          <h2 className="font-bold text-gray-300">Qarzdor Talabalar (May 2025)</h2>
          <div className="relative">
             <FiSearch className="absolute left-3 top-3 text-gray-500" />
             <input type="text" placeholder="Qidirish..." className="bg-[#1a1a1a] border border-gray-800 rounded-lg py-2 pl-10 pr-4 text-sm outline-none focus:border-emerald-500 w-64" />
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-500 text-xs uppercase border-b border-gray-900 tracking-wider">
              <th className="p-5 font-medium">#</th>
              <th className="p-5 font-medium">Talaba</th>
              <th className="p-5 font-medium">Guruh</th>
              <th className="p-5 font-medium">Telefon</th>
              <th className="p-5 font-medium text-right">Amal</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {loading ? (
              <tr><td colSpan="5" className="p-10 text-center text-emerald-500 italic">Yuklanmoqda...</td></tr>
            ) : debtors.length === 0 ? (
              <tr><td colSpan="5" className="p-10 text-center text-gray-500 italic">Hozirda qarzdorlar topilmadi.</td></tr>
            ) : (
              debtors.map((debtor, index) => (
                <tr key={debtor._id || index} className="border-b border-gray-900 hover:bg-white/[0.02] transition">
                  <td className="p-5 text-gray-500">{index + 1}</td>
                  <td className="p-5 font-bold text-white">
                    {typeof debtor.student_id === 'object' 
                      ? `${debtor.student_id?.first_name || ''} ${debtor.student_id?.last_name || ''}` 
                      : (debtor.student_id || "ID")}
                  </td>
                  <td className="p-5 text-gray-400">
                    {typeof debtor.group_id === 'object' ? debtor.group_id?.name : (debtor.group_id || "Guruh")}
                  </td>
                  <td className="p-5 text-gray-400">{debtor.student_id?.phone || "—"}</td>
                  <td className="p-5 text-right">
                    <button 
                      onClick={() => {
                        setPaymentData({
                          ...paymentData, 
                          student_id: debtor.student_id?._id || debtor.student_id, 
                          group_id: debtor.group_id?._id || debtor.group_id
                        });
                        setShowModal(true);
                      }}
                      className="text-emerald-500 hover:text-emerald-400 font-bold transition underline"
                    >
                      To'lov qilish
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-[#121212] border border-gray-800 p-8 rounded-2xl w-full max-w-md shadow-2xl relative">
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white"><FiX size={24}/></button>
            <h2 className="text-2xl font-bold mb-6 text-emerald-500">To'lovni Qabul Qilish</h2>
            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Talaba ID</label>
                <input 
                  type="text" value={paymentData.student_id} required
                  className="w-full bg-[#1a1a1a] border border-gray-800 p-3 rounded-lg text-white outline-none focus:border-emerald-500"
                  onChange={(e) => setPaymentData({...paymentData, student_id: e.target.value})}
                />
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Guruh ID</label>
                <input 
                  type="text" value={paymentData.group_id} required
                  className="w-full bg-[#1a1a1a] border border-gray-800 p-3 rounded-lg text-white outline-none focus:border-emerald-500"
                  onChange={(e) => setPaymentData({...paymentData, group_id: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Summa</label>
                  <input 
                    type="number" value={paymentData.payment_price} required placeholder="Masalan: 500000"
                    className="w-full bg-[#1a1a1a] border border-gray-800 p-3 rounded-lg text-white outline-none focus:border-emerald-500"
                    onChange={(e) => setPaymentData({...paymentData, payment_price: e.target.value})}
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Oy (Month)</label>
                  <input 
                    type="month" value={paymentData.month} required
                    className="w-full bg-[#1a1a1a] border border-gray-800 p-3 rounded-lg text-white outline-none focus:border-emerald-500"
                    onChange={(e) => setPaymentData({...paymentData, month: e.target.value})}
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">To'lov turi</label>
                <select 
                  value={paymentData.method}
                  className="w-full bg-[#1a1a1a] border border-gray-800 p-3 rounded-lg text-white outline-none focus:border-emerald-500"
                  onChange={(e) => setPaymentData({...paymentData, method: e.target.value})}
                >
                  <option value="naqd">Naqd</option>
                  <option value="plastic">Plastik (Karta)</option>
                  <option value="payme">Payme / Click</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-500 mb-1 block">Sana</label>
                <input 
                  type="date" value={paymentData.paidAt} required
                  className="w-full bg-[#1a1a1a] border border-gray-800 p-3 rounded-lg text-white outline-none focus:border-emerald-500"
                  onChange={(e) => setPaymentData({...paymentData, paidAt: e.target.value})}
                />
              </div>
              <button 
                type="submit" disabled={saveLoading}
                className="w-full bg-emerald-600 py-3 rounded-lg font-bold hover:bg-emerald-700 transition mt-4 disabled:opacity-50"
              >
                {saveLoading ? "Saqlanmoqda..." : "Tasdiqlash"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}