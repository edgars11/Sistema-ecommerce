import React from 'react'
import { Truck,Zap, BadgePercent, ShoppingBag } from 'lucide-react';
import Title from '../../components/ui/Title';

const ourSpecsData = [
    {
        title: "Envío Gratis",
        descripcion: "¡Envío GRATIS en compras mayores a $100 en todo el país!",
        icon: Truck
    },
    {
        title: "Compra rápida",
        descripcion: "Elige tu producto, confirma tu pedido y listo. Sin precesos complicados.",
        icon: Zap
    },
    {
        title: "Tienda de distinción",
        descripcion: "Calida, estilo y buen gusto en cada detalle de nuestros productos.",
        icon: ShoppingBag
    },
    {
        title: "Ahorra Siemrre",
        descripcion: "Ofertas pensadas para ti todos los días, precios justos y accesibles.",
        icon: BadgePercent
    },
];

const OurSpecs = () => {
  return (
    <section className='px-6 mt-[35px] mb-[35px] max-w-6xl mx-auto'>
        <Title 
        visibleButton={false} 
        title="Lo que nos distingue"
        descripcion="Presentamos las caracteristicas más importantes de nuestra empresa." 
        />

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16'>
            {ourSpecsData.map((spec, index) =>(
                <div key={index} className='relative px-6 py-6 bg-slate-100 border border-slate-300 rounded-xl text-center transition hover:shadow-lg'>
                    {/* ICONO */}
                    <div className='absolute -top-6 left-1/2 -translate-x-1/2 size-12 bg-orange-600 text-white flex items-center justify-center rounded-lg shadow'>
                    <spec.icon size={22} />
                    </div>
                    {/* CONTENT */}
                    <h3 className='mt-6 text-slate-800 font-semibold'>
                        {spec.title}
                    </h3>
                    <p className='mt-3 text-sm text-slate-600'>
                        {spec.descripcion}
                    </p>
                </div>
            ))}
        </div>
    </section>
  )
}

export default OurSpecs