"use client";

import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import MobileSidebar from "./MobileSidebar";

interface AdminShellProps {
  children: ReactNode;
}

export default function AdminShell({
  children,
}: AdminShellProps) {
  const [
    isSidebarCollapsed,
    setIsSidebarCollapsed,
  ] = useState(false);

  const [
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  ] = useState(false);

  function toggleSidebar() {
    setIsSidebarCollapsed(
      (previous) => !previous
    );
  }

  function openMobileMenu() {
    setIsMobileMenuOpen(true);
  }

  function closeMobileMenu() {
    setIsMobileMenuOpen(false);
  }

  // Close the mobile drawer when switching
  // to a desktop-sized viewport.

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 64rem)"
    );

    function handleBreakpointChange(
      event: MediaQueryListEvent
    ) {
      if (event.matches) {
        setIsMobileMenuOpen(false);
      }
    }

    mediaQuery.addEventListener(
      "change",
      handleBreakpointChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleBreakpointChange
      );
    };
  }, []);

  return (
    <div
      className="
        flex min-h-dvh
        bg-background text-foreground
      "
    >
      <AdminSidebar
        isCollapsed={isSidebarCollapsed}
      />

      <MobileSidebar
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
      />

      <div className="min-w-0 flex-1">
        <AdminHeader
          isSidebarCollapsed={isSidebarCollapsed}
          isMobileMenuOpen={isMobileMenuOpen}
          onToggleSidebar={toggleSidebar}
          onOpenMobileMenu={openMobileMenu}
        />

        <main
          id="admin-main"
          className="
            mx-auto w-full max-w-7xl
            px-4 py-6
            sm:px-6 lg:px-8
          "
        >
          {children}
        </main>
      </div>
    </div>
  );
}