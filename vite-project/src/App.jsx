import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/Login";
import MainLayout from "./layout/MainLayout";
import Managerlar from "./Pages/Managerlar";
import Adminlar from "./Pages/Adminlar";
import Ustozlar from "./Pages/Ustozlar";
import Studentlar from "./Pages/Studentlar";
import Guruhlar from "./Pages/Guruhlar";
import Kurslar from "./Pages/Kurslar";
import Payment from "./Pages/Payment";
import Sozlamalar from "./Pages/Sozlamalar";
import Asosiy from "./Pages/Asosiy";
import Profile from "./Pages/Profile";

const App = () => {
  const isAuth = localStorage.getItem("token");

  return (
    <Routes>
      {/* Agar allaqachon tizimga kirgan bo'lsa, login sahifasiga kirishni oldini olish */}
      <Route  path="/login"  element={isAuth ? <Navigate to="/" /> : <Login />}  />
      {/* Asosiy sahifa va uning ichki sahifalari */}
      <Route path="/"  element={isAuth ? <MainLayout /> : <Navigate to="/login" />} >
        {/* Index route - asosiy sahifa */}
        <Route index element={<Navigate to="asosiy" />} />
        <Route path="asosiy" element={<Asosiy />} />
        <Route path="managerlar" element={<Managerlar />} />
        <Route path="adminlar" element={<Adminlar />} />
        <Route path="ustozlar" element={<Ustozlar />} />
        <Route path="studentlar" element={<Studentlar />} />
        <Route path="guruhlar" element={<Guruhlar />} />
        <Route path="kurslar" element={<Kurslar />} />
        <Route path="payment" element={<Payment />} />
        <Route path="profile" element={<Profile />} />
        <Route path="sozlamalar" element={<Sozlamalar />} />
      </Route>

      {/* Agar noto'g'ri manzil kiritilsa, token bo'lsa asosiy sahifaga, bo'lmasa login sahifasiga yo'naltirish */}
      <Route path="*" element={<Navigate to={isAuth ? "/" : "/login"} />} />
    </Routes>
  );
};

export default App;