
"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Layers,
  LogOut,
  ChevronRight,
  CircleDollarSign,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar"
import { SeedDataButton } from "./seed-data"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard, href: "/admin" },
    { name: "CRM (Leads)", icon: Users, href: "/admin/crm" },
    { name: "Finance", icon: CircleDollarSign, href: "/admin/finance" },
    { name: "Portfolio", icon: Briefcase, href: "/admin/portfolio" },
    { name: "Services", icon: Layers, href: "/admin/services" },
  ]

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-slate-50 dark:bg-slate-950">
        <Sidebar className="border-r border-border/50 rounded-none">
          <SidebarHeader className="border-b px-6 py-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-none bg-secondary font-headline text-lg font-bold text-primary">
                K
              </div>
              <span className="font-headline font-bold tracking-tight text-foreground">Admin Hub</span>
            </Link>
          </SidebarHeader>
          <SidebarContent className="px-3 py-4">
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.name}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    tooltip={item.name}
                    className={cn(
                      "transition-all rounded-none",
                      pathname === item.href ? "bg-secondary text-primary hover:bg-secondary/80 font-bold" : "hover:bg-accent"
                    )}
                  >
                    <Link href={item.href}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="border-t p-4 space-y-2">
            <SeedDataButton />
            <Button variant="ghost" className="w-full justify-start gap-2 text-destructive hover:bg-destructive/10 rounded-none" asChild>
              <Link href="/">
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Link>
            </Button>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset>
          <header className="sticky top-0 z-30 flex h-16 items-center border-b bg-background/95 px-6 backdrop-blur">
            <SidebarTrigger className="mr-4 rounded-none" />
            <div className="flex-1">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">Koncepts Agency</h2>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="hidden sm:flex rounded-none" asChild>
                <Link href="/" target="_blank">View Live Site</Link>
              </Button>
              <div className="h-8 w-8 rounded-none bg-secondary text-primary flex items-center justify-center font-bold">
                AD
              </div>
            </div>
          </header>
          <main className="p-6">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
