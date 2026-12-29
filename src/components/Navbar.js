"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Menu,
  X,
  LogIn,
  UserPlus,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import { getMe, logoutUser } from "@/lib/api";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const dashboardRoutes = {
    admin: "/admin",
    doctor: "/doctor",
    patient: "/patient",
  };

  useEffect(() => {
    async function checkAuth() {
      try {
        const data = await getMe();
        setUser(data.user || data);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    checkAuth();
  }, []);

  async function handleLogout() {
    try {
      await logoutUser();
      setUser(null);
      setMenuOpen(false);
      window.location.href = "/";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  const dashboardLink = user
    ? dashboardRoutes[user.role]
    : "/login";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#087F8C] text-white">
            <Activity size={23} strokeWidth={2.5} />
          </div>

          <span className="text-2xl font-bold tracking-tight text-[#172B4D]">
            Medi<span className="text-[#087F8C]">Book</span>
          </span>
        </Link>

        {/* Desktop auth buttons */}
        <div className="hidden items-center gap-3 md:flex">
          {!loading && !user && (
            <>
              <Link
                href="/login"
                className="flex items-center gap-2 rounded-xl border border-[#087F8C] px-5 py-2.5 text-sm font-semibold text-[#087F8C] transition hover:bg-[#D9F3ED]"
              >
                <LogIn size={16} />
                Login
              </Link>

              <Link
                href="/register"
                className="flex items-center gap-2 rounded-xl bg-[#087F8C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#066B76]"
              >
                <UserPlus size={16} />
                Register
              </Link>
            </>
          )}

          {!loading && user && (
            <>
              <Link
                href={dashboardLink}
                className="flex items-center gap-2 rounded-xl border border-[#087F8C] px-5 py-2.5 text-sm font-semibold text-[#087F8C] transition hover:bg-[#D9F3ED]"
              >
                <LayoutDashboard size={17} />
                Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-xl bg-[#087F8C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#066B76]"
              >
                <LogOut size={17} />
                Logout
              </button>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-[#172B4D] transition hover:bg-[#D9F3ED] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {!loading && !user && (
              <div className="flex gap-3 pt-3">
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 rounded-xl border border-[#087F8C] py-3 text-center text-sm font-semibold text-[#087F8C]"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 rounded-xl bg-[#087F8C] py-3 text-center text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </div>
            )}

            {!loading && user && (
              <div className="flex flex-col gap-3 border-t border-gray-100 pt-4">
                <Link
                  href={dashboardLink}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 font-semibold text-[#087F8C]"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 font-semibold text-red-600"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
