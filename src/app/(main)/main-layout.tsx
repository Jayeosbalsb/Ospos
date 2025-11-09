
'use client'

import * as React from 'react'
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset,
  SidebarHeader,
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
  Loader2,
} from "lucide-react"

import { Logo } from '@/components/logo'
import { useUser } from '@/hooks/use-user'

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
  const { user, loading } = useUser();

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between gap-4 bg-primary px-4 text-primary-foreground sm:px-6">
      <div className="flex items-center gap-4">
        {isMobile && <SidebarTrigger />}
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="flex items-center gap-4 cursor-pointer">
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <span>Welcome, {user.name}</span>}
            <Avatar>
              <AvatarFallback className="bg-primary-foreground text-primary">
                {loading ? <Loader2 className="h-4 w-4 animate-spin"/> : user.name?.charAt(0)}
              </AvatarFallback>
            </Avatar>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/profile">
              <User className="mr-2 h-4 w-4" />
              <span>Edit Profile</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/login">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  )
}

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="bg-sidebar text-sidebar-foreground">
        <SidebarHeader className='p-4 flex items-center justify-center'>
            <Logo part="main" />
        </SidebarHeader>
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
                    <span className="text-base">{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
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
