import type { ReactNode } from "react";

import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

interface AdminShellProps {
  children: ReactNode;
}

export default function AdminShell({
  children,
}: AdminShellProps) {
  return (
    <div
      className="
        flex min-h-dvh
        bg-background text-foreground
      "
    >
      <AdminSidebar />

      <div className="min-w-0 flex-1">
        <AdminHeader />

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