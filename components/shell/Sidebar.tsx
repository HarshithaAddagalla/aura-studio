"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/nav";
import { useStudioStore } from "@/store/studioStore";
import { ChevronLeftIcon } from "@/components/ui/icons";

export function Sidebar() {
  const pathname = usePathname();
  const open = useStudioStore((s) => s.sidebarOpen);
  const toggle = useStudioStore((s) => s.toggleSidebar);

  return (
    <motion.aside
      aria-label="Workspace navigation"
      initial={false}
      animate={{ width: open ? 240 : 64 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed left-0 top-topnav z-30 hidden h-[calc(100vh-72px)] flex-col border-r border-hairline bg-surface/80 backdrop-blur-xl lg:flex"
    >
      <nav className="flex flex-1 flex-col gap-1 p-3">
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
              title={item.label}
              className={cn(
                "focus-aura group relative flex items-center gap-3 rounded-md px-3 py-3 transition-colors duration-base",
                active
                  ? "text-text-primary"
                  : "text-text-secondary hover:text-text-primary",
              )}
            >
              {active && (
                <motion.span
                  layoutId="sidebar-active"
                  className="absolute inset-0 -z-10 rounded-md bg-card"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {active && (
                <span className="absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-pill bg-gradient-aura" />
              )}
              <Icon
                className={cn(
                  "h-5 w-5 shrink-0 transition-transform duration-base group-hover:scale-110",
                  active && "text-gold",
                )}
              />
              <AnimatePresence initial={false}>
                {open && (
                  <motion.span
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -6 }}
                    transition={{ duration: 0.18 }}
                    className="whitespace-nowrap font-body text-sm"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      {/* credits widget */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mx-3 mb-3 overflow-hidden rounded-md border border-hairline bg-card p-4"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted">
              Render credits
            </p>
            <p className="mt-2 font-display text-2xl text-text-primary">
              128<span className="text-text-muted">/200</span>
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-pill bg-bg">
              <div className="h-full w-[64%] rounded-pill bg-gradient-aura" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* collapse toggle */}
      <button
        type="button"
        onClick={toggle}
        aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
        className="focus-aura m-3 flex items-center justify-center gap-2 rounded-md border border-hairline py-2 text-text-secondary transition-colors duration-base hover:bg-card hover:text-text-primary active:scale-95"
      >
        <ChevronLeftIcon
          className={cn(
            "h-4 w-4 transition-transform duration-base",
            !open && "rotate-180",
          )}
        />
        {open && <span className="font-body text-xs">Collapse</span>}
      </button>
    </motion.aside>
  );
}
