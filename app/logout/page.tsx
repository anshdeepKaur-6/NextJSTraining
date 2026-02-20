"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    async function logout() {
      await fetch("/api/logout", { method: "POST" });
      router.replace("/login");
    }

    logout();
  }, [router]);

  return <p className="p-6">Logging out...</p>;
}
