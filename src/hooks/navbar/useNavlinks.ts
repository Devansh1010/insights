import { Bookmark, BookOpen, Compass, PenLine, UserRound } from "lucide-react"
import { useSession } from "next-auth/react"

export const useNavlinks = () => {
    const { data: session } = useSession()
    
    const navLinks = [
        {
            name: "Explore",
            href: "/user/explore",
            icon: Compass,
        },

    ]

    const userMenu = [
        {
            name: "My Articles",
            href: "/user/my-blogs",
            icon: PenLine,
        },
        {
            name: "My Series",
            href: "/user/series",
            icon: BookOpen,
        },
        {
            name: "Saved Articles",
            href: "/user/saved-articles",
            icon: Bookmark,
        },
        {
            name: "Profile",
            href: `/user/profile/${session?.user?._id}`,
            icon: UserRound,
        },
    ]

    return {
        navLinks,
        userMenu
    }
}