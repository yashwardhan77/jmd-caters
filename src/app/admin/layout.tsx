"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Inbox,
  Utensils,
  Flame,
  Camera,
  Star,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/admin/login") {
      setAuthorized(true);
      return;
    }

    const auth = sessionStorage.getItem("jmd_admin_auth");
    if (!auth) {
      router.replace("/admin/login");
    } else {
      setAuthorized(true);
    }
  }, [pathname, router]);

  const handleLogout = () => {
    sessionStorage.removeItem("jmd_admin_auth");
    sessionStorage.removeItem("jmd_admin_user");
    router.push("/admin/login");
  };

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!authorized) {
    return (
      <div className="min-h-screen bg-[#1E0505] flex items-center justify-center text-white text-sm">
        Checking admin permissions...
      </div>
    );
  }

  const navItems = [
    { name: "Dashboard Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Booking Inquiries", href: "/admin/enquiries", icon: Inbox },
    { name: "Menu Packages", href: "/admin/packages", icon: Utensils },
    { name: "Live Food Stalls", href: "/admin/live-counters", icon: Flame },
    { name: "Photo Gallery", href: "/admin/gallery", icon: Camera },
    { name: "Testimonials", href: "/admin/testimonials", icon: Star },
    { name: "Business Settings", href: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#160303] text-stone-200 flex flex-col md:flex-row">
      {/* Mobile Top Nav */}
      <div className="md:hidden bg-[#240808] border-b border-[#C9A84C]/30 p-4 flex items-center justify-between text-white">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-[#C9A84C] bg-[#1a0505] p-0.5">
            <Image src="/logo.png" alt="Logo" width={32} height={32} className="rounded-full" />
          </div>
          <span className="font-royal font-bold text-sm text-[#F5E6B3]">JMD Admin</span>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg bg-white/10 text-white"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 z-40 h-screen w-64 bg-[#200606] border-r border-[#C9A84C]/30 flex flex-col justify-between p-5 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="space-y-6">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 pb-4 border-b border-white/10">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#C9A84C] bg-[#1a0505] p-0.5 shadow-md shrink-0">
              <Image src="/logo.png" alt="Logo" width={48} height={48} className="rounded-full" />
            </div>
            <div>
              <h2 className="font-royal text-base font-bold text-[#F5E6B3] leading-tight">
                JMD Caters
              </h2>
              <span className="text-[10px] text-[#E7C970] font-bold uppercase tracking-wider">
                Admin Console
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                    isActive
                      ? "bg-[#6B1A1A] text-[#F5E6B3] shadow-md border-l-4 border-[#C9A84C]"
                      : "text-white/75 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-[#C9A84C]" : "text-white/60"}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="space-y-2 pt-4 border-t border-white/10 text-xs">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/5 transition-colors"
          >
            <span>Live Website</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#C9A84C]" />
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-lg text-red-300 hover:text-red-200 hover:bg-red-950/50 transition-colors"
          >
            <LogOut className="w-4 h-4 text-red-400" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Content Container */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
