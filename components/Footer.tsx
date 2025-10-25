import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
    return (
        <footer id="contacto" className="bg-white border-t">
            <div className="px-4 md:px-10 lg:px-20 mx-auto max-w-7xl py-10">
                <div className="grid md:grid-cols-3 gap-12 mb-8">
                    <div>
                        <h3 className="font-bold text-lg text-gray-900 mb-4">Clinident</h3>
                        <p className="text-gray-600 mb-4">Cuidamos de tu sonrisa, cuidamos de ti.</p>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-600 hover:text-gray-900">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-600 hover:text-gray-900">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="#" className="text-gray-600 hover:text-gray-900">
                                <Twitter className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg text-gray-900 mb-4">Contacto</h3>
                        <ul className="space-y-2 text-gray-600">
                            <li>Calle Falsa 123, Springfield</li>
                            <li>Teléfono: (123) 456-7890</li>
                            <li>Email: contacto@sonrisaperfecta.com</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-gray-900 mb-4 text-lg">Ubicación</h3>
                        <div className='w-full h-48'>
                        <iframe
                            className='rounded-lg'
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3036.9980084026674!2d-3.7187864999999998!3d40.431042999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd4229b7ef0550a3%3A0xf3e37db71ad19024!2sClinident%2C%20Dra%20Claudia%20Mu%C3%B1oz%20Naranjo!5e0!3m2!1ses!2ses!4v1761234005543!5m2!1ses!2ses"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                        </div>
                    </div>
                </div>

                <div className="border-t pt-8 text-center text-gray-600">
                    <p>&copy; 2025 Clinident. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    )
}