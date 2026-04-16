"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { Sidebar } from "@/components/admin/sidebar";
import { ADMIN_NAV_LINKS } from "@/lib/constants";
import { MenuIcon, ExternalLinkIcon } from "lucide-react";

function getPageTitle(pathname: string): string {
  if (pathname === "/admin") return "Dashboard";
  const match = ADMIN_NAV_LINKS.find(
    (link) => link.href !== "/admin" && pathname.startsWith(link.href)
  );
  return match?.label ?? "Admin";
}

export function AdminHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const title = getPageTitle(pathname);

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b bg-card px-4 lg:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={() => setOpen(true)}
      >
        <MenuIcon className="size-5" />
        <span className="sr-only">Toggle menu</span>
      </Button>

      <h1 className="text-base font-semibold">{title}</h1>

      <div className="ml-auto">
        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          View site
          <ExternalLinkIcon className="size-3.5" />
        </Link>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <SheetTitle className="sr-only">Navigation</SheetTitle>
          <Sidebar onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </header>
  );
}
