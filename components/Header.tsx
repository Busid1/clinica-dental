import Link from "next/link";
import { Button } from "./ui/button";
import { Activity, Calendar } from "lucide-react";

export default function Header() {
    return (
        <header className="bg-white border-b">
            <nav className="max-w-7xl mx-auto px-4 md:px-10 lg:px-20 py-3">
                <div className="flex justify-between items-center">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-primary rounded p-1.5">
                            <Activity className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-lg font-semibold text-gray-900">Clinident</span>
                    </Link>
                    <div className="hidden md:flex gap-8 items-center">
                        <Link href="/" className="text-gray-700 hover:text-gray-900 transition">Inicio</Link>
                        <Link href="/servicios" className="text-gray-700 hover:text-gray-900 transition">Servicios</Link>
                        <Link href="/#nosotros" className="text-gray-700 hover:text-gray-900 transition">Nosotros</Link>
                        <Link href="/#contacto" className="text-gray-700 hover:text-gray-900 transition">Contacto</Link>
                        <Button asChild size="lg" className="bg-primary hover:bg-cyan-600 text-white rounded-md">
                            <Link style={{fontWeight: 700}} className='flex gap-2 items-center' href="/reservar">Reservar Cita <Calendar className='w-4'/></Link>
                        </Button>
                    </div>
                </div>
            </nav>
        </header>
    );
}