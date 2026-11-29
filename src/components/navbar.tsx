"use client"

import * as React from "react"
import Link from "next/link"
import { signOut, useSession } from "next-auth/react"

import {
    Menu,
    X,
    ChevronDown,
    PenLine,
    LogOut,

} from "lucide-react"

import { cn } from "@/lib/utils"

import { Button } from "@/components/ui/button"
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar"

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ModeToggle } from "./theme"
import { useNavlinks } from "@/hooks/navbar/useNavlinks"
import { useIsActive } from "@/hooks/navbar/useIsActive"
import { useNavigation } from "@/hooks/navbar/useNavigation"



export function Navbar() {

    const { data: session } = useSession()

    const [isOpen, setIsOpen] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)

    const { navLinks, userMenu } = useNavlinks()

    useNavigation({setScrolled, setIsOpen, isOpen})

    const closeMobileMenu = () => {
        setIsOpen(false)
    }

    const isActive = useIsActive()

    const initials =
        session?.user?.email
            ?.slice(0, 1)
            .toUpperCase() || "U"

    return (
        <>

            <nav
                className={cn(
                    "fixed inset-x-0 top-0 z-50 transition-all duration-300",

                    scrolled
                        ? "border-b border-border/60 bg-background/80 backdrop-blur-xl"
                        : "bg-transparent"
                )}
            >

                <div
                    className={cn(
                        "mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8",

                        scrolled
                            ? "h-16"
                            : "h-20"
                    )}
                >

                    <Link
                        href="/"
                        className="group flex items-center"
                    >

                        <span className="font-serif text-xl font-bold tracking-tight sm:text-2xl">

                            Insights

                            <span className="text-primary transition-colors group-hover:text-primary/70">
                                .
                            </span>

                        </span>

                    </Link>


                    {/* =========================
                        DESKTOP NAVIGATION
                    ========================== */}

                    <div className="hidden items-center md:flex">

                        {/* Primary navigation */}

                        <div className="flex items-center gap-1">

                            {navLinks.map((link) => {

                                const Icon = link.icon
                                const active = isActive(link.href)

                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={cn(
                                            "group relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all",

                                            active
                                                ? "bg-primary/10 text-primary"
                                                : "text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                                        )}
                                    >

                                        <Icon className="h-4 w-4" />

                                        {link.name}

                                    </Link>
                                )
                            })}

                        </div>


                        {/* Divider */}

                        <div className="mx-4 h-5 w-px bg-border" />


                        {/* =========================
                            USER ACTIONS
                        ========================== */}

                        {session?.user ? (

                            <div className="flex items-center gap-3">

                                {/* Write button */}

                                <Link href="/write-blog">

                                    <Button
                                        size="sm"
                                        className="gap-2 rounded-full px-4 shadow-sm"
                                    >

                                        <PenLine className="h-4 w-4" />

                                        Write

                                    </Button>

                                </Link>


                                {/* User menu */}

                                <DropdownMenu>

                                    <DropdownMenuTrigger asChild>

                                        <button
                                            className={cn(
                                                "group flex items-center gap-2 rounded-full p-1 transition-all",
                                                "hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary/30"
                                            )}
                                        >

                                            <Avatar className="h-9 w-9 border border-border">

                                                {session.user.image ? (

                                                    <AvatarImage
                                                        src={session.user.image}
                                                        alt={session.user.name || "User"}
                                                    />

                                                ) : (

                                                    <AvatarFallback className="text-sm font-semibold">
                                                        {initials}
                                                    </AvatarFallback>

                                                )}

                                            </Avatar>


                                            <ChevronDown
                                                className="mr-1 hidden h-4 w-4 text-muted-foreground transition-transform group-data-[state=open]:rotate-180 sm:block"
                                            />

                                        </button>

                                    </DropdownMenuTrigger>


                                    <DropdownMenuContent
                                        align="end"
                                        sideOffset={8}
                                        className="w-60 rounded-xl p-2"
                                    >

                                        {/* User information */}

                                        <DropdownMenuLabel className="px-3 py-2">

                                            <div className="flex items-center gap-3">

                                                <Avatar className="h-10 w-10">

                                                    {session.user.image ? (

                                                        <AvatarImage
                                                            src={session.user.image}
                                                            alt={session.user.name || "User"}
                                                        />

                                                    ) : (

                                                        <AvatarFallback>
                                                            {initials}
                                                        </AvatarFallback>

                                                    )}

                                                </Avatar>


                                                <div className="min-w-0">

                                                    <p className="truncate text-sm font-semibold">
                                                        {session.user.name || "User"}
                                                    </p>

                                                    <p className="text-xs text-muted-foreground">
                                                        Your account
                                                    </p>

                                                </div>

                                            </div>

                                        </DropdownMenuLabel>


                                        <DropdownMenuSeparator />


                                        {/* Menu */}

                                        <DropdownMenuGroup>

                                            {userMenu.map((item) => {

                                                const Icon = item.icon

                                                return (
                                                    <DropdownMenuItem
                                                        key={item.href}
                                                        asChild
                                                        className="cursor-pointer rounded-lg"
                                                    >

                                                        <Link
                                                            href={item.href}
                                                            className="flex items-center gap-3"
                                                        >

                                                            <Icon className="h-4 w-4 text-muted-foreground" />

                                                            {item.name}

                                                        </Link>

                                                    </DropdownMenuItem>
                                                )
                                            })}

                                        </DropdownMenuGroup>


                                        <DropdownMenuSeparator />


                                        <DropdownMenuItem
                                            onSelect={() => signOut()}
                                            className="cursor-pointer rounded-lg text-destructive focus:text-destructive"
                                        >

                                            <LogOut className="mr-3 h-4 w-4" />

                                            Sign out

                                        </DropdownMenuItem>

                                    </DropdownMenuContent>

                                </DropdownMenu>


                                <ModeToggle />

                            </div>

                        ) : (

                            <div className="flex items-center gap-3">

                                <Link href="/auth/signin">

                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        className="rounded-full px-4"
                                    >
                                        Sign in
                                    </Button>

                                </Link>


                                <Link href="/auth/signup">

                                    <Button
                                        size="sm"
                                        className="rounded-full px-5"
                                    >
                                        Get Started
                                    </Button>

                                </Link>


                                <ModeToggle />

                            </div>

                        )}

                    </div>


                    {/* =========================
                        MOBILE CONTROLS
                    ========================== */}

                    <div className="flex items-center gap-2 md:hidden">

                        {session?.user && (

                            <Link href="/write-blog">

                                <Button
                                    size="icon"
                                    variant="ghost"
                                    className="h-10 w-10 rounded-full"
                                >
                                    <PenLine className="h-5 w-5" />
                                </Button>

                            </Link>

                        )}


                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsOpen((prev) => !prev)}
                            className="h-10 w-10 rounded-full"
                            aria-label={
                                isOpen
                                    ? "Close menu"
                                    : "Open menu"
                            }
                            aria-expanded={isOpen}
                        >

                            {isOpen ? (

                                <X className="h-5 w-5" />

                            ) : (

                                <Menu className="h-5 w-5" />

                            )}

                        </Button>

                    </div>

                </div>


                {/* =========================
                    MOBILE MENU
                ========================== */}

                <div
                    className={cn(
                        "overflow-hidden border-t bg-background/95 backdrop-blur-xl transition-all duration-300 md:hidden",

                        isOpen
                            ? "max-h-[calc(100vh-4rem)] opacity-100"
                            : "max-h-0 border-transparent opacity-0"
                    )}
                >

                    <div className="max-h-[calc(100vh-4rem)] overflow-y-auto px-4 py-5 sm:px-6">

                        {/* =========================
                            USER PROFILE
                        ========================== */}

                        {session?.user && (

                            <div className="mb-5 flex items-center gap-3 rounded-2xl border bg-muted/40 p-4">

                                <Avatar className="h-11 w-11">

                                    {session.user.image ? (

                                        <AvatarImage
                                            src={session.user.image}
                                            alt={session.user.name || "User"}
                                        />

                                    ) : (

                                        <AvatarFallback>
                                            {initials}
                                        </AvatarFallback>

                                    )}

                                </Avatar>


                                <div className="min-w-0">

                                    <p className="truncate font-semibold">
                                        {session.user.name || "User"}
                                    </p>

                                    <p className="text-sm text-muted-foreground">
                                        Welcome back 👋
                                    </p>

                                </div>

                            </div>

                        )}


                        {/* =========================
                            DISCOVER
                        ========================== */}

                        <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                            Discover
                        </div>


                        <div className="space-y-1">

                            {navLinks.map((link) => {

                                const Icon = link.icon
                                const active = isActive(link.href)

                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        onClick={closeMobileMenu}
                                        className={cn(
                                            "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",

                                            active
                                                ? "bg-primary/10 text-primary"
                                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                        )}
                                    >

                                        <Icon className="h-5 w-5" />

                                        {link.name}

                                    </Link>
                                )

                            })}

                        </div>


                        {/* =========================
                            YOUR SPACE
                        ========================== */}

                        {session?.user && (

                            <>

                                <div className="my-5 border-t" />

                                <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                    Your Space
                                </div>


                                <div className="space-y-1">

                                    {userMenu.map((link) => {

                                        const Icon = link.icon
                                        const active = isActive(link.href)

                                        return (
                                            <Link
                                                key={link.href}
                                                href={link.href}
                                                className={cn(
                                                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",

                                                    active
                                                        ? "bg-primary/10 text-primary"
                                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                                )}
                                            >

                                                <Icon className="h-5 w-5" />

                                                {link.name}

                                            </Link>
                                        )

                                    })}

                                </div>

                            </>

                        )}


                        {/* =========================
                            ACTION
                        ========================== */}

                        <div className="my-5 border-t" />

                        {session?.user ? (

                            <div className="space-y-3">

                                <Link href="/write-blog">

                                    <Button
                                        className="w-full rounded-xl gap-2"
                                    >

                                        <PenLine className="h-4 w-4" />

                                        Write a Story

                                    </Button>

                                </Link>


                                <button
                                    onClick={() => signOut()}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10"
                                >

                                    <LogOut className="h-4 w-4" />

                                    Sign out

                                </button>

                            </div>

                        ) : (

                            <div className="space-y-3">

                                <Link href="/auth/signup">

                                    <Button className="w-full rounded-xl">
                                        Get Started
                                    </Button>

                                </Link>


                                <Link href="/auth/signin">

                                    <Button
                                        variant="outline"
                                        className="w-full rounded-xl"
                                    >
                                        Sign In
                                    </Button>

                                </Link>

                            </div>

                        )}


                        {/* =========================
                            THEME
                        ========================== */}

                        <div className="mt-5 flex items-center justify-between rounded-xl border px-4 py-3">

                            <span className="text-sm font-medium">
                                Theme
                            </span>

                            <ModeToggle />

                        </div>

                    </div>

                </div>

            </nav>

        </>
    )
}