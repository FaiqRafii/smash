import { useEffect, useState } from "react"


const Navbar = () => {
    const [active, setActive] = useState(false)

    useEffect(() => {
        const scrollHandler = () => {
            if (window.scrollY > 150) {
                setActive(true)
            } else {
                setActive(false)
            }
        }

        window.addEventListener("scroll", scrollHandler)
        return () => { window.removeEventListener("scroll", scrollHandler) }
    })
    return (
        <div className="navbar py-7 flex items-center justify-between">
            <div className="logo">
                <h1 className="text-3xl font-bold bg-white text-black p-1 md:bg-transparent md:text-white">Portfolio</h1>
            </div>
            <ul className={`menu flex items-center fixed left-1/2 -translate-x-1/2 md:opacity-100 md:top-0 md:translate-x-0 md:static md:bg-transparent transition-all md:transition-none bg-white/30 backdrop-blur-md rounded-br-2xl rounded-bl-2xl p-4 sm:gap-10 gap-4 ${active ? "top-0 opacity-100" : "-top-10 opacity-0"}`}>
                <li><a href="#" className="sm:text-lg text-base font-medium">Beranda</a></li>
                <li><a href="#" className="sm:text-lg text-base font-medium">Tentang</a></li>
                <li><a href="#" className="sm:text-lg text-base font-medium">Proyek</a></li>
                <li><a href="#" className="sm:text-lg text-base font-medium">Kontak</a></li>
            </ul>
        </div>
    )
}

export default Navbar