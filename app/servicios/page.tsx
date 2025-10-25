'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Activity, Sparkles, User, Facebook, Instagram, Twitter } from 'lucide-react';
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function ServiciosPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <section className="px-6">
        <div className="px-4 md:px-10 lg:px-20 mx-auto max-w-7xl">
          <div className="text-center py-10 md:py-20">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Nuestros Servicios</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ofrecemos una amplia gama de servicios dentales para asegurar que tengas la mejor salud bucal,
              utilizando la última tecnología y un enfoque personalizado.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <Card className="border overflow-hidden hover:shadow-lg transition-shadow">
              <div
                className="w-full h-48 bg-cover bg-center"
                data-alt="Limpieza dental profesional"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBfpXHVSZXAdJqLAK2ibAaCVu0PXf7tCQxGOlinIeS43Q3mWrXiCalyC3ekGJTBLLAq8bACCwtWwAz2DJkwLbmTJs-3j_0q6J9mOBNabBt2WaXIK9OH6VgLUSrqfhJiX3VlI0xlt1uLDHDfrm-R5v8-1H3YQNPBziZEyzOm2WX28kMGxAnMQC5gTl5Zb7dSnNaoM3sp-n0b1v7hL112L9RhfKZ_5ao_0NSLmfpZ-c2w_YHNONEhBDMwyzbqad_lKjP76rKXgIDSUJg")' }}
              ></div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Limpieza Dental</h3>
                <p className="text-gray-600 leading-relaxed">
                  Mantén tus dientes sanos y libres de placa con nuestras limpiezas profesionales realizadas por
                  higienistas expertos.
                </p>
              </CardContent>
            </Card>

            <Card className="border overflow-hidden hover:shadow-lg transition-shadow">
              <div
                className="w-full h-48 bg-cover bg-center"
                style={{
                  backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuD2OUxJ9AxmpOTs4KrYt6JhMvM0mk9sYWpoMPY-eK3NHlxwWRZlWZbF1xIl0mO0PGwbp7CniD939_WRwB9lfY9EIz4LcvzR2LeQvqgXCBk4LHDSEe5DvID4ORAKW_G-hHtfKXwZQqxmJZrenfmMSscMWaDgVSfsJ4b-T0CszriqDvzVY-j7_3ktEVqlhFTA4bG9H17i7TvnqDFii-YxQb08B76kNt3F12vTTGmDXtqDncifZEom6uNDy88UpOkRs8S3GEq4s-s0s7Q")`,
                }}
                data-alt="Tratamiento de ortodoncia"
                aria-label="Imagen de tratamiento de ortodoncia"
              />
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Ortodoncia</h3>
                <p className="text-gray-600 leading-relaxed">
                  Consigue la sonrisa alineada que siempre has deseado con nuestros modernos y discretos
                  tratamientos de ortodoncia.
                </p>
              </CardContent>
            </Card>

            <Card className="border overflow-hidden hover:shadow-lg transition-shadow">
              <div className="w-full h-48 bg-cover bg-center" data-alt="Blanqueamiento dental" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC5p2nuEloaI-EPZGZf0tKSFhsIQK-7hifN4GwHWOtekx2U9gB9qZKR3hS5s0vt4mkBIcu9IO2sHlWtR8CAgstj-oNB_wlDwcr4YVMkj9K2INLHX_tVcD2P7DKnuC6DQwW4988dOhD2xAvg3cW7OV_YQJzC-lBUXZA9YZ3lSVis7aPJcfhdH8ti__uPsucGpj_840XlZD0v6I-JxttnVlJre1YkIt5hwxyiDyQcrm9uislG2L5lMsatIHPs9R5PFyaLC5t5qM61raE")' }}></div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Blanqueamiento Dental</h3>
                <p className="text-gray-600 leading-relaxed">
                  Luce una sonrisa más blanca y radiante con nuestros seguros y efectivos tratamientos de
                  blanqueamiento dental.
                </p>
              </CardContent>
            </Card>

            <Card className="border overflow-hidden hover:shadow-lg transition-shadow">
              <div
                className="w-full h-48 bg-cover bg-center"
                data-alt="Implantes dentales"
                style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuB6tFDflZgBz29qPfYd1nie6-Ab2Zpw0ggPBcRVKoTqcWudb6bnJwgfD-JqyO5Ilo5tVdGHSvWiP8LMlLN0dCYx1wl3Nu6T-VwCZG4xZup5NIq3aaElRQUdX9sm5zDPfcj2R7p__nyN0mmCsv28xm7JJo8zbENzON2S7ZMKwRepaa8WSJJkjGsRTtLHOicAIOKX7ymRNFFN-_8j1Cm-mjUmRT_-2qwpu7YdgMyz2KpEQ-z5zGCM8UgKIG8hT16W0wSBaFuaj8dakAM")` }}
              />
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Implantes Dentales</h3>
                <p className="text-gray-600 leading-relaxed">
                  Recupera la funcionalidad y estética de tu boca con implantes dentales de alta calidad que se
                  sienten y lucen naturales.
                </p>
              </CardContent>
            </Card>

            <Card className="border overflow-hidden hover:shadow-lg transition-shadow">
              <div className="w-full h-48 bg-cover bg-center" data-alt="Endodoncia" style={{ backgroundImage: 'url("https://dlerma.es/wp-content/uploads/2021/10/extraccion-de-dientes-endodonciados-cuando-es-necesario.jpg")' }}></div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Endodoncia</h3>
                <p className="text-gray-600 leading-relaxed">
                  Salva tus dientes dañados con nuestro tratamiento de conducto, aliviando el dolor y preservando
                  tu sonrisa natural.
                </p>
              </CardContent>
            </Card>

            <Card className="border overflow-hidden hover:shadow-lg transition-shadow">
              <div className="w-full h-48 bg-cover bg-center" data-alt="Endodoncia" style={{ backgroundImage: 'url("https://us.123rf.com/450wm/topvectors/topvectors1808/topvectors180802636/111535292-little-children-take-care-of-and-clean-a-large-smiling-tooth-pediatric-dentistry-and-caring-for.jpg")' }}></div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Odontopediatría</h3>
                <p className="text-gray-600 leading-relaxed">
                  Cuidamos de la salud dental de los más pequeños en un ambiente amigable y divertido para crear
                  hábitos saludables desde la infancia.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="px-4 md:px-10 lg:px-20 mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Testimonios de nuestros pacientes</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border bg-white">
              <CardContent className="p-8">
                <div className="flex justify-center mb-4">
                  <img className='rounded-full w-12' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-WZCN_jqspLOle2tIsl_fgAfDOv_vySTHgO6T4lR3u_z0IqWDKsRYhR_iIoflxjQ80nk&usqp=CAU" alt="" />
                </div>
                <p className="text-gray-600 italic mb-4 text-center leading-relaxed">
                  "El trato fue excepcional y el resultado de mi blanqueamiento dental superó mis expectativas.
                  ¡Recomiendo esta clínica a todos!"
                </p>
                <p className="font-semibold text-gray-900 text-center">- María García</p>
              </CardContent>
            </Card>

            <Card className="border bg-white">
              <CardContent className="p-8">
                <div className="flex justify-center mb-4">
                  <img className='rounded-full w-12' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXHNYPDIj2y3liIr6SD2iqUMsCOXJwWVuqrz3ymt-vZwclsrOifw5MvRBy6nvT9L_fBrQ&usqp=CAU" alt="" />
                </div>
                <p className="text-gray-600 italic mb-4 text-center leading-relaxed">
                  "Mi hijo tenía miedo de ir al dentista, pero el equipo de odontopediatría fue increíble. Ahora va
                  feliz a sus revisiones. ¡Muchas gracias!"
                </p>
                <p className="font-semibold text-gray-900 text-center">- Juan Pérez</p>
              </CardContent>
            </Card>

            <Card className="border bg-white">
              <CardContent className="p-8">
                <div className="flex justify-center mb-4">
                  <img className='rounded-full w-12' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNlXZlMguDa-0yDfWZbxjbWqSu4TCEK8d-gEDkQWIUK3Ox1Sx2VnDyYy6oKpWjw0ALTXY&usqp=CAU" alt="" />
                </div>
                <p className="text-gray-600 italic mb-4 text-center leading-relaxed">
                  "Me pusieron implantes dentales y el proceso fue indoloro y muy profesional. Estoy muy contenta
                  con mi nueva sonrisa."
                </p>
                <p className="font-semibold text-gray-900 text-center">- Javier López</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
