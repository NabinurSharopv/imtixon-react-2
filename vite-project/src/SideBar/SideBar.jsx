import { NavLink, useNavigate } from "react-router-dom";

const mainLinks = [
  { to: "/asosiy", label: "Asosiy", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l9-9 9 9M4 10v10a1 1 0 001 1h3m10-11v10a1 1 0 01-1 1h-3" />
      </svg>
    ) },
  { to: "/managerlar", label: "Managerlar", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1M12 7a4 4 0 110-8 4 4 0 010 8z" />
      </svg>
    ) },
  { to: "/adminlar", label: "Adminlar", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 21a8 8 0 0116 0" />
      </svg>
    ) },
  { to: "/ustozlar", label: "Ustozlar", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v7" />
      </svg>
    ) },
  { to: "/studentlar", label: "Studentlar", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14v7" />
      </svg>
    ) },
  { to: "/guruhlar", label: "Guruhlar", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a4 4 0 00-4-4h-1M7 20H2v-2a4 4 0 014-4h1" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 7a4 4 0 100-8 4 4 0 000 8z" />
      </svg>
    ) },
  { to: "/kurslar", label: "Kurslar", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2v-7" />
      </svg>
    ) },
  { to: "/payment", label: "Payment", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <circle cx="12" cy="14" r="2" />
      </svg>
    ) },
];

const otherLinks = [
  { to: "/sozlamalar", label: "Sozlamalar", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09a1.65 1.65 0 00-1-1.51 1.65 1.65 0 00-1.82.33l-.06.06A2 2 0 014.27 17.9l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09a1.65 1.65 0 001.51-1 1.65 1.65 0 00-.33-1.82L4.21 6.27A2 2 0 016.1 4.27l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001 1.51V6a2 2 0 014 0v.09c.23.67.66 1.24 1.27 1.61.61.37 1.34.49 2 .32h.09a2 2 0 011.64 1.64z" />
      </svg>
    ) },
  { to: "/profile", label: "Profile", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 15c2.5 0 4.847.645 6.879 1.804M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ) },
  { to: "/logout", label: "Chiqish", icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
      </svg>
    ) },
];

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Tokenni o'chirish
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("✅ Muvaffaqiyatli chiqdingiz!");
    window.location.href = "/login";
  };

  return (
    <aside className="w-64 bg-black border-r border-gray-800 sticky top-0 h-full flex flex-col">
        <div className="p-3 flex-1">
        <h1 className="text-lg font-bold mb-1 text-white">Admin CRM</h1>
        <p className="text-sm font-semibold mb-2 text-white/70">Menu</p>

        <div className="flex flex-col space-y-1">
          {mainLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => {
                const base = 'flex items-center gap-3 px-2 py-2 rounded-md text-sm font-medium';
                const active = 'bg-transparent border border-gray-600 text-white';
                const inactive = 'text-white/80 hover:bg-white/5';
                return `${base} ${isActive ? active : inactive}`;
              }}
            >
              <span className="flex-none w-6 h-6 flex items-center justify-center text-white/80">{link.icon}</span>
              <span className="ml-3 text-sm text-white/90">{link.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="pt-4">
          <h3 className="text-white font-semibold mb-2">Boshqalar</h3>
          <div className="flex flex-col space-y-1 mb-2">
            {otherLinks.map((link) => (
              link.to === "/logout" ? (
                <button
                  key={link.label}
                  onClick={handleLogout}
                  className="flex items-center px-2 py-2 rounded-md text-sm font-medium text-white/80 hover:bg-white/5 w-full text-left"
                >
                  <span className="flex-none w-6 h-6 flex items-center justify-center text-white/80">{link.icon}</span>
                  <span className="ml-3 text-sm text-white/90">{link.label}</span>
                </button>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => {
                    const base = 'flex items-center gap-3 px-2 py-2 rounded-md text-sm font-medium';
                    const active = 'bg-transparent border border-gray-600 text-white';
                    const inactive = 'text-white/80 hover:bg-white/5';
                    return `${base} ${isActive ? active : inactive}`;
                  }}
                >
                  <span className="flex-none w-6 h-6 flex items-center justify-center text-white/80">{link.icon}</span>
                  <span className="flex-1 truncate text-white/90 text-sm">{link.label}</span>
                </NavLink>
              )
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;