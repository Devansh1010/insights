import { usePathname } from "next/navigation"

export const useIsActive = () => {
    const pathname = usePathname()

    const isActive = (href: string) => {


        if (href === "/user/explore") {
            return pathname.startsWith("/user/explore")
        }

        if (href === "/user/series") {
            return pathname.startsWith("/user/series")
        }

        return pathname === href
    }

    return isActive
}