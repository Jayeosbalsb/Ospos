'use client'

import * as React from 'react'
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  LayoutDashboard,
  ShoppingCart,
  Boxes,
  History,
  Award,
  Percent,
  BarChart,
  LogOut,
  User,
} from "lucide-react"

import { Logo } from '@/components/logo'

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/inventory", icon: Boxes, label: "Inventory" },
  { href: "/pos", icon: ShoppingCart, label: "POS System" },
  { href: "/discounts", icon: Percent, label: "Discounts" },
  { href: "/loyalty", icon: Award, label: "Loyalty Program" },
  { href: "/reports", icon: BarChart, label: "Reports" },
  { href: "/transactions", icon: History, label: "Transactions" },
]

const PageHeader = () => {
  const { isMobile } = useSidebar();

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 bg-primary px-4 text-primary-foreground sm:px-6">
      <div className="flex items-center gap-4">
        {isMobile ? <SidebarTrigger /> : <Logo />}
      </div>
      <div className="flex items-center gap-4">
        <span>Welcome, Admin User</span>
        <Avatar>
          <AvatarFallback className="bg-primary-foreground text-primary">AU</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="bg-sidebar text-sidebar-foreground">
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.label}
                    className="data-[active=true]:bg-sidebar-accent"
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="mt-auto">
           <SidebarMenu>
              <SidebarMenuItem>
                <Link href="#">
                  <SidebarMenuButton tooltip="Edit Profile">
                    <User />
                    <span>Edit Profile</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                 <Link href="/login">
                  <SidebarMenuButton tooltip="Logout">
                    <LogOut />
                    <span>Logout</span>
                  </SidebarMenuButton>
                 </Link>
              </SidebarMenuItem>
           </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <div className="flex flex-col w-full">
        <PageHeader />
        <SidebarInset>
          <main className="flex-1 p-4 sm:p-6">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
