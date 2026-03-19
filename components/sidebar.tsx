"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileSearch,
  FileEdit,
  MessageSquare,
  Linkedin,
  DollarSign,
  Users,
  Globe,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const navItems = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
  },
  {
    label: "ATS Check",
    icon: FileSearch,
    href: "/dashboard/ats-check",
  },
  {
    label: "CV Tailor",
    icon: FileEdit,
    href: "/dashboard/cv-tailor",
  },
  {
    label: "Interview Coach",
    icon: MessageSquare,
    href: "/dashboard/interview",
  },
  {
    label: "LinkedIn",
    icon: Linkedin,
    href: "/dashboard/linkedin",
  },
  {
    label: "Offers",
    icon: DollarSign,
    href: "/dashboard/offers",
  },
  {
    label: "Networking",
    icon: Users,
    href: "/dashboard/networking",
  },
  {
    label: "Portfolio",
    icon: Globe,
    href: "/dashboard/portfolio",
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <aside className="w-64 min-h-screen flex flex-col bg-[#2D1B69] text-white">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
            <span className="font-bold text-white text-sm">J</span>
          </div>
          <span className="font-bold text-white text-lg">JobGPT</span>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-[#00B4D8] text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Sign out */}
      <div className="px-3 py-4 border-t border-white/10">
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5 shrink-0" />
          Sign out
        </button>
      </div>
    </aside>
  );
}
