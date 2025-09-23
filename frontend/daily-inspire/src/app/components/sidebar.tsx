"use client";

import React, { useState } from "react";
import { Home, User, Heart, Layers, Menu, X, ChevronDown, Edit } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";



const links = [
  { name: "Home", icon: <Home className="w-5 h-5" />, href: "/dashboard" },
  { name: "My Profile", icon: <User className="w-5 h-5" />, href: "/authentication/profile" },
  { name: "Favorites", icon: <Heart className="w-5 h-5" />, href: "/myinspiration" },
  { name: "Categories", icon: <Layers className="w-5 h-5" />, href: "/category" },
  { name: "Journal", icon: <Edit className="w-5 h-5" />, href: "/Journal" },
];


interface UserType {
  name: string;
  email: string;
  avatar?: string;
}

interface SidebarProps {
  user: UserType | null;
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>; 
}

const Sidebar = ({ user,sidebarOpen, setSidebarOpen }: SidebarProps) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(true); 
  const [userMenuOpen, setUserMenuOpen] = useState(false); 
   const router = useRouter();

    const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/authentication/register/login"); 
  };

   return (
    <>
      {/* Toggle Button */}
      <button
        className="fixed top-7 left-5 z-50 p-1 rounded-md bg-purple-500 text-white shadow-lg"
        onClick={() => setSidebarOpen(!sidebarOpen)}  // 🔑 use the prop here
      >
        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-2 left-0 h-full bg-gradient-to-b from-orange-100 via-pink-100 to-purple-100 
          px-6 pt-[5px] pb-6 flex flex-col shadow-lg z-40 border-t border-r border-purple-200 rounded-r-xl
          transform transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-64"}`}
      >
  {/* Logo */}
  <div className=" mt-3 mb-6 text-center sm:text-left">
    <h1 className="text-2xl font-extrabold text-purple-800 drop-shadow-md">
      ✨ Daily Inspire
    </h1>
  </div>

  {/* Links */}
  <nav className="flex-1 flex flex-col gap-3">
    {links.map((link) => {
      const isActive = pathname === link.href;
      return (
        <a
          key={link.name}
          href={link.href}
          className={`flex items-center gap-3 px-4 py-2 rounded-xl font-medium transition shadow-sm ${
            isActive
              ? "bg-purple-500 text-white shadow-lg"
              : "text-purple-800 hover:bg-purple-200/50"
          }`}
        >
          {link.icon}
          <span>{link.name}</span>
        </a>
      );
    })}
  </nav>

  {/* User Info at Bottom */}
  <div className="mt-auto relative">
    <button
      className="w-full flex items-center gap-3 px-4 py-2 rounded-xl bg-white/50 hover:bg-white/70 text-purple-800 font-medium shadow-inner transition"
      onClick={() => setUserMenuOpen(!userMenuOpen)}>
      <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold">
        {user?.name?.charAt(0).toUpperCase() || "U"}
      </div>
      <span className="flex-1">{user?.name || "User"}</span>

      <ChevronDown
        className={`w-4 h-4 transition-transform ${
          userMenuOpen ? "rotate-180" : ""
        }`}
      />
    </button>

    {userMenuOpen && (
   <div className="absolute bottom-14 left-0 w-full bg-white rounded-xl shadow-lg p-3 text-sm text-gray-700">
    <div className="flex items-center gap-3">
      {/* Profile Icon */}
      <div className="w-9 h-9 flex items-center justify-center rounded-full bg-purple-100 text-purple-600">
        <User className="w-5 h-5" />
      </div>

      {/* Name & Email */}
      <div>
        <p className="font-medium">{user?.name || "User"}</p>
        <p className="text-gray-500 text-xs">{user?.email || "Not provided"}</p>
      </div>
    </div>

    <button
      className="mt-3 w-full bg-purple-500 text-white rounded-xl py-1 hover:bg-purple-600 transition"
      onClick={handleLogout}>
      Logout
    </button>
  </div>
)}
</div>
</div>

    </>
  );
};

export default Sidebar;
