"use client";
import { useState } from "react"
import Link from "next/link"
import { Menu, X, Phone } from "lucide-react"



export default function Navbar() {

    const [open, setOpen] = useState(false);

  return (
    <header className=" fixed bg-black top-0 left-0 z-50 text-white w-full" >
        <nav className="flex justify-between items-center text-white container mx-auto px-6 py-4 ">
           
            <Link href="/">
                <h1 className="font-bold text-2xl" >
                    Home<span className="text-orange-500">Vibe</span>
                </h1>
            </Link>

            <ul className="hidden md:flex justify-between items-center gap-8 font-medium">
                <li><Link href="/" className="hover:text-orange-400 transition">Home</Link></li>
                <li><Link href="/services" className="hover:text-orange-400 transition">Services</Link></li>
                <li><Link href="/about" className="hover:text-orange-400 transition">About</Link></li>
                <li><Link href="/contact" className="hover:text-orange-400 transition">Contact</Link></li>
            </ul>

            <div className="hidden md:flex items-center gap-4 text-orange-500 rounded-lg py-2 px-4">
                <Phone size={20}/>
                <a href="tel:+212600000000" className="font-bold">
                    +212 6 00 00 00 00
                </a>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X size={28} /> : <Menu size={28} />}
            </button>
        </nav>

        {/* Mobile menu */}
        {open && (
            <div className="md:hidden bg-black/95 text-white">
                <ul className="flex flex-col items-center gap-6 py-6 font-medium">
                    <li><Link href="/" onClick={()=>setOpen(false)}>Home</Link></li>
                    <li><Link href="/services" onClick={()=>setOpen(false)}>Services</Link></li>
                    <li><Link href="/about" onClick={()=>setOpen(false)}>About</Link></li>
                    <li><Link href="/contact" onClick={()=>setOpen(false)}>Contact</Link></li>

                    <li className="flex items-center gap-3 bg-orange-500 px-5 py-3 rounded-lg">
                        <Phone size={18} />
                        <a href="tel:+212600000000" className="font-semibold">
                            Call Now
                        </a>
                    </li>
                </ul>
                
            </div>
         )} 
    
    </header>
    
  )
}
