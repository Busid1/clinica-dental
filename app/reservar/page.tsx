'use client';

import { Facebook, Instagram, Twitter } from 'lucide-react';
import Header from '@/components/Header';
import CalendlyWidget from '@/components/CalendlyWidget';
import Footer from '@/components/Footer';

const services = [
  'Limpieza Dental',
  'Ortodoncia',
  'Blanqueamiento Dental',
  'Implantes Dentales',
  'Endodoncia',
  'Odontopediatría'
];

export default function ReservarPage() {

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Reserva tu Cita</h1>
          <p className="text-lg text-gray-600">
            Completa el siguiente formulario para agendar tu próxima visita. Nuestro equipo se pondrá en contacto
            contigo para confirmar los detalles.
          </p>
        </div>
        <CalendlyWidget/>
      </main>

      <Footer />
    </div>
  );
}
