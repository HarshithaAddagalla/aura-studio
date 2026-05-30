"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/nav";
import { useStudioStore } from "@/store/studioStore";
import { GradientButton } from "@/components/ui/GradientButton";
import { MenuIcon, PlusIcon, SparkleIcon } from "@/components/ui/icons";

export function TopNav() {
  const pathname = usePathname();
  const toggleSidebar = useStudioStore((s) => s.toggleSidebar);
  const toggleAIDrawer = useStudioStore((s) => s.toggleAIDrawer);

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-topnav">
      <div className="glass flex h-full items-center gap-4 border-b border-hairline px-4 sm:px-6">
        {/* sidebar toggle (mobile + collapse) */}
        <button
          type="button"
          onClick={toggleSidebar}
          aria-label="Toggle navigation"
          className="focus-aura grid h-10 w-10 place-items-center rounded-md text-text-secondary transition-colors duration-base hover:bg-card hover:text-text-primary active:scale-95"
        >
          <MenuIcon />
        </button>

        {/* logo */}
        <Link href="/" className="focus-aura group flex items-center gap-2" aria-label="Aura Studio home">
          <span className="font-display text-3xl font-semibold leading-none tracking-tight text-gradient-aura">
            AURA
          </span>
          <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.4em] text-text-muted sm:inline">
            studio
          </span>
        </Link>

        {/* primary nav (desktop) */}
        <nav aria-label="Primary" className="ml-6 hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "focus-aura relative rounded-pill px-4 py-2 font-body text-sm transition-colors duration-base",
                  active
                    ? "text-text-primary"
                    : "text-text-secondary hover:text-text-primary",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-pill bg-card"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {/* AI assistant trigger */}
          <button
            type="button"
            onClick={toggleAIDrawer}
            aria-label="Open AI Director"
            className="focus-aura group hidden h-10 items-center gap-2 rounded-pill border border-hairline px-4 text-text-secondary transition-colors duration-base hover:border-violet/50 hover:text-text-primary active:scale-95 sm:flex"
          >
            <SparkleIcon className="h-4 w-4 text-violet transition-transform duration-base group-hover:rotate-12" />
            <span className="font-body text-sm">AI Director</span>
          </button>

          <GradientButton variant="filled" size="md" className="hidden sm:inline-flex">
            <PlusIcon className="h-4 w-4" />
            New Project
          </GradientButton>

          {/* avatar */}
          <button
            type="button"
            aria-label="Account menu"
            className="focus-aura relative h-10 w-10 overflow-hidden rounded-pill ring-1 ring-hairline transition-transform duration-base hover:scale-105 active:scale-95"
          >
            <span className="absolute inset-0 bg-gradient-flux opacity-90" />
            <span className="relative grid h-full w-full place-items-center font-display text-base font-semibold text-bg">
              M
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
