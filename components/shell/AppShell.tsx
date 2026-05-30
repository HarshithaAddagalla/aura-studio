"use client";

import { type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/nav";
import { useStudioStore } from "@/store/studioStore";
import { TopNav } from "./TopNav";
import { Sidebar } from "./Sidebar";
import { AIAssistantDrawer } from "./AIAssistantDrawer";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const sidebarOpen = useStudioStore((s) => s.sidebarOpen);

  return (
    <div className="relative min-h-screen bg-bg">
      {/* fixed film-grain overlay across the whole app */}
      <div className="grain-overlay fixed inset-0 z-[60]" aria-hidden />

      <TopNav />
      <Sidebar />

      <main
        className={cn(
          "min-h-screen pt-topnav transition-[padding] duration-500 ease-aura-out",
          // left padding tracks the sidebar width — desktop only
          sidebarOpen ? "lg:pl-sidebar-expanded" : "lg:pl-sidebar-collapsed",
        )}
      >
        <ErrorBoundary context="Route render">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="pb-24 lg:pb-0"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </ErrorBoundary>
      </main>

      <AIAssistantDrawer />

      {/* mobile bottom nav */}
      <MobileTabBar pathname={pathname} />
    </div>
  );
}

function MobileTabBar({ pathname }: { pathname: string }) {
  return (
    <nav
      aria-label="Primary mobile"
      className="glass fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-hairline px-2 py-2 lg:hidden"
    >
      {navItems.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href));
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            aria-label={item.label}
            className={cn(
              "focus-aura flex flex-1 flex-col items-center gap-1 rounded-md py-1.5 transition-colors duration-base",
              active ? "text-gold" : "text-text-secondary",
            )}
          >
            <Icon className="h-5 w-5" />
            <span className="font-body text-[10px]">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
