'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Activity, Sparkles, Calendar } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutUs from '@/components/AboutUs';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <section className="relative py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-10 lg:px-20">
          <div className="relative rounded-2xl overflow-hidden h-[400px] flex items-center justify-center">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5t4SXYR6-e465wVQxkBBVLf_Fps5AWh_f5nOsbCp9wOX4nX3p8FMrF4micaVRr_d3z7wgi2jasyHy61itpr33xi-dqY-l__HM6-arNGTFbwLbOBqIOOJY7oNOl2IF0fcLYstwdMrzb1146dEA4QwEyYNNmPEwcUB47IHkv7MR53txI2v9YMRMnbmck8gklO_DEGv6ojw4jMngGsDVRzTYRntgk93PqxKEVbgplwN7s6TcvAL2KK3vONOZSIZzPiVAOclGepTZMTM"
              alt="Clínica Dental"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 text-white text-center px-8 max-w-3xl">
              <h1 className="text-6xl font-extrabold mb-4">Clinident</h1>
              <p className="text-2xl font-medium">Cuidamos de tu sonrisa, cuidamos de ti</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
            ¿Listo para tu próxima cita? Reserva ahora con facilidad.
          </h1>
          <Button asChild size="lg" className="bg-primary hover:bg-cyan-600 text-white rounded-md">
            <Link style={{fontWeight: 700}} className='flex gap-2 items-center' href="/reservar">Reservar Cita <Calendar className='w-4' /></Link>
          </Button>
        </div>
      </section>

      <section id="servicios" className="py-16">
        <div className="px-4 md:px-10 lg:px-20 mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Nuestros Servicios</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ofrecemos una amplia gama de servicios dentales para asegurar que tengas la mejor salud bucal.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <span className="material-symbols-outlined text-primary text-4xl">cleaning_services</span>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Limpieza Dental</h3>
                <p className="text-gray-600 leading-relaxed">
                  Mantén tus dientes sanos y limpios con nuestras limpiezas profesionales.
                </p>
              </CardContent>
            </Card>

            <Card className="border hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <span className="material-symbols-outlined text-primary text-4xl">dentistry</span>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Ortodoncia</h3>
                <p className="text-gray-600 leading-relaxed">
                  Consigue la sonrisa que siempre has querido con nuestros tratamientos de ortodoncia.
                </p>
              </CardContent>
            </Card>

            <Card className="border hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <span className="material-symbols-outlined text-primary text-4xl">auto_awesome</span>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Blanqueamiento Dental</h3>
                <p className="text-gray-600 leading-relaxed">
                  Luce una sonrisa más blanca y brillante con nuestros tratamientos de blanqueamiento.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section >

      <AboutUs />
      <Footer />
    </div >
  );
}
