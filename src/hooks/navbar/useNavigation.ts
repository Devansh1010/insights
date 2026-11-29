import { useEffect } from "react"

type NavigationProps = {
    setScrolled: (input: boolean) => void
    setIsOpen: (input: boolean) => void,
    isOpen: boolean
}

export const useNavigation = ({
    setScrolled,
    setIsOpen,
    isOpen
}: NavigationProps ) => {

    //Scroll Nav Handing
    useEffect(() => {

        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }

        handleScroll()

        window.addEventListener("scroll", handleScroll)

        return () => {
            window.removeEventListener("scroll", handleScroll)
        }

    }, [setScrolled])


    //Close nav on escape button
    useEffect(() => {

        const handleKeyDown = (event: KeyboardEvent) => {

            if (event.key === "Escape") {
                setIsOpen(false)
            }

        }

        window.addEventListener("keydown", handleKeyDown)

        return () => {
            window.removeEventListener("keydown", handleKeyDown)
        }

    }, [setIsOpen])

    //Hide scroll on open navbar (mobile view and open profile view)
    useEffect(() => {

        if (!isOpen) return

        document.body.style.overflow = "hidden"

        return () => {
            document.body.style.overflow = ""
        }

    }, [isOpen])
}