import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom';
import { Facebook } from '../svg/Facebook';
import { Instagram } from '../svg/Instagram';
import { TikTok } from '../svg/Tiktok';


const Footer = () => {
  return (
    <footer className='bg-gray-950 text-gray-300 pt-12 pb-8'>
        <div className='max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8'>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-12'>
                {/* SECCIÓN 1: LOGO DESCRIPCIÓN */}
                <div className='flex flex-col gap-4'>
                    <Link to="/">
                        <img src="/images/logo.png" alt="Logo empresa" className='h-10 object-contain w-fit' />
                    </Link>
                    <p className='text-sm leading-relaxed max-w-xs'>
                        Tu tienda de confianza para encontrar los mejores productos con envíos a todo el país. Calidad y rapidez en cada entrega.
                    </p>

                    <div className='flex gap-4 mt-2'>
                        <Facebook size={20} className="hover:text-orange-500 cursor-pointer transition-colors" />
                        <Instagram size={20} className="hover:text-orange-500 cursor-pointer transition-colors" />
                        <TikTok size={20} className="hover:text-orange-500 cursor-pointer transition-colors" />
                    </div>
                </div>
                {/* SECCIÓN 2: ENLACES RÁPIDOS  */}
                <div className=''>
                    <h3 className='text-white font-bold text-lg mb-6 uppercase tracking-wider'> Explorar</h3>
                    <ul className='flex flex-col gap-3 text-sm'>
                        <li><Link to="/" className='hover:text-orange-500 transition-colors'>Inicio</Link></li>
                        <li><Link to="/productos" className='hover:text-orange-500 transition-colors'>Todos los productos</Link></li>
                        <li><Link to="/nosotros" className='hover:text-orange-500 transition-colors'>Sobre Nosotros</Link></li>
                        <li><Link to="/contacto" className='hover:text-orange-500 transition-colors'>Preguntas Frecuentes</Link></li>
                    </ul>
                </div>
                {/* SECCIÓN 3: CONTACTO */}
                <div className=''>
                    <h3 className='text-white font-bold text-lg mb-6 uppercase tracking-wider'> Contacto</h3>
                    <ul className='flex flex-col gap-4 text-sm'>
                        <li className='flex items-center gap-3'> <Mail size={18} className='text-orange-500' /> <span>soporte@tutienda.com</span></li>
                        <li className='flex items-center gap-3'> <Phone size={18} className='text-orange-500' /> <span>+593 98 139 0682</span></li>
                        <li className='flex items-center gap-3'> <MapPin size={18} className='text-orange-500' /> <span>Parroquia Cumbe Via Jima y Calle Sucre</span></li>
                    </ul>
                </div>
            </div>
            {/* LINEA DIVISORA Y COPYRIGHT */}
            <div className='border-t border-gray-800 mt-12 pt-8 text-center text-xs'>
                <p>&copy; {new Date().getFullYear()}Shop. Todos los derechos reservados.  </p>
            </div>
        </div>
    </footer>
  )
}

export default Footer