import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-gray-950 text-white p-4 fixed w-full z-40 top-0 shadow-lg flex items-center justify-between">
            <Link href="/" className="text-3xl font-extrabold text-blue-400 tracking-wide">AIDO</Link>
            <div className="space-x-8">
                <Link href="#problema" className="text-gray-300 hover:text-blue-400 transition duration-300 text-lg">Problema</Link>
                <Link href="#solucion" className="text-gray-300 hover:text-blue-400 transition duration-300 text-lg">Solucion</Link>
                <Link href="#funciona" className="text-gray-300 hover:text-blue-400 transition duration-300 text-lg">Como funciona</Link>
                <Link href="#Contacto" className="text-gray-300 hover:text-blue-400 transition duration-300 text-lg">Contacto</Link>

            </div>
        </nav>
    );
}