"use client";

import {createContext, useContext, useEffect, useState} from "react";

import { usePathname, useRouter } from "next/navigation";

import LoadingState from "./LoadingState";

import { getMe } from "@/lib/api";

const DashboardUserContext = createContext(null);

export function useDashboardUser() {
  return useContext(DashboardUserContext);
}

const dashboardRoutes = {
  admin: "/admin",
  doctor: "/doctor",
  patient: "/patient",
};

export default function DashboardLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function checkAuthentication() {
      try {
        setLoading(true);
        setError("");

        const data = await getMe();

        if (!data.user) {
          throw new Error("Unable to retrieve your account.");
        }

        if (!active) return;

        const currentUser = data.user;
        const expectedRole = pathname.startsWith("/admin")
          ? "admin"
          : pathname.startsWith("/doctor")
          ? "doctor"
          : pathname.startsWith("/patient")
          ? "patient"
          : null;

        if (!dashboardRoutes[currentUser.role]) {
          router.replace("/login");
          return;
        }

        setUser(currentUser);

        if (expectedRole && currentUser.role !== expectedRole) {
          router.replace(dashboardRoutes[currentUser.role]);
        }

      } catch (err) {
        if (!active) return;

        router.replace("/login");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    checkAuthentication();

    return () => {
      active = false;
    };
  }, [pathname, router]);

  if (loading || !user) {
    return <LoadingState message="Verifying your account..." />;
  }

  const expectedRole = pathname.startsWith("/admin")
    ? "admin"
    : pathname.startsWith("/doctor")
    ? "doctor"
    : pathname.startsWith("/patient")
    ? "patient"
    : null;

  if (expectedRole && user.role !== expectedRole) {
    return <LoadingState message="Redirecting to your dashboard..." />;
  }

  return (
    <DashboardUserContext.Provider value={user}>

          <main>
            {children}
          </main>

    </DashboardUserContext.Provider>
  );
}
