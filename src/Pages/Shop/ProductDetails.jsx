import React from 'react'
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Heart, TruckIcon, CheckCircleIcon, ShoppingCart, Zap } from 'lucide-react'

import { staticProducts } from '../../data/products'

const ProductDetails = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    // 2. Buscar producto y estados locales 
    const product = staticProducts.find((p)=> p.id === parseInt(id));

    const[activeIndezx, setActiveIndex] = useState(0);
    const[isZoomed, setIsZoomed] = useState(false);
    const[position, setPosition] = useState({x:0, y:0});
    const[quantity, setQuantity] = useState(0);
    const[isFavorite, setIsFavorite] = useState(false);

    if(!product) return <p className='text-center mt-20 font-bold text-gray-500'>Producto no encontrado</p>

    const images = Array.isArray(product.images) ? product.images : [product.images];

    const isOffer = product.isOffer;
    const currentPrice = isOffer ? product.offerPrice : product.salePrice;

    // Dividir precio para el diseño profesional
    const priceParts = {
        int: Math.floor(currentPrice),
        decimal: (currentPrice % 1).toFixed(2).split('.')[1] || "00"
    }
    // --- HANDLERS ---
    const handleMouseMove = (e) =>{
        if(!isZoomed) return;
        const {left, top, width, height} = e.currentTarget.getBoundingClientRect();

        const x = ((e.pageX - left - window.scrollX) / width) * 100;
        const y = ((e.pageY - top - window.scrollY) / height) * 100;
        setPosition({x,y});

    }
    
  return (
    <div className='pb-28 lg:pb-12 bg-white'>
        <div className='max-w-[1450px] mx-auto px-4 sm:px-10 pt-8'>
            {/* HEADER MOVIL */}
            <div className='lg:hidden mb-6'>
                <p className='text-xs text-gray-500 font-semibold'>
                    {product.brand || 'Premium'}                   
                </p>
                <h1 className='text-2xl font-semibold text-gray-900'>
                    {product.name}
                </h1>
            </div>
            <div className='flex flex-col lg:flex-row gap-10 items-start'>
                {/* COLUMNA IZQUIERDA: IMÁGENES */}
                <div className='w-full lg:w-[55%] lg:sticky lg:top-24'>
                    <div className='flex flex-col sm:flex-row gap-4'>
                        {/* Miniaturas */}
                        <div className='hidden sm:flex sm:flex-col gap-3 order-2 sm:order-1'>
                            {
                                images.map((img, index)=>(
                                    <button key={index} onClick={()=> setActiveIndex(index)} className={`w-20 h-20 border-2 rounded-xl p-1 transition-all ${activeIndezx === index ? 'border-black' : 'border-gray-100 opacity-60'}`}>
                                        <img src={img} alt="thumb"  className='w-full h-full object-contain'/>
                                    </button>
                                ))
                            }
                        </div>
                        {/* Imagen principal con Zoom */}
                        <div className='relative flex-1 bg-white border border-gray-100 rounded-3xl overflow-hidden h-[350px] md:h-[550px] flex items-center justify-center'>
                            <div className='w-full h-full overflow-hidden cursor-zoom-in' onMouseMove={handleMouseMove} onMouseEnter={()=> setIsZoomed(true)} onMouseLeave={()=> setIsZoomed(false)}>
                            <img src={images[activeIndezx]} alt={product.name} style={{
                                transformOrigin: `${position.x}% ${position.y}%`,
                                transform: isZoomed ? "scale(2)" : "scale(1)"
                            }} 
                            className='w-full h-full object-contain transition-transform duration-200'
                            />
                            </div>
                            {/* Boton Favorito */}
                            <button onClick={()=> setIsFavorite(!isFavorite)} className='absolute top-4 right-4 bg-white shadow-md p-3 rounded-full z-10 hover:scale-110 transition-transform'>
                            <Heart size={22} className={isFavorite ? "fill-red-500 text-red-500": "text-gray-400"} />
                            </button>
                        </div>
                    </div>
                </div>
                {/* COLUMNA DERECHA: INFO */}
                <div className='w-full lg:w-[45%]'>
                    <div className='hidden lg:block mb-4'>
                        <span className='bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-bold uppercase'>
                            {product.brand || 'Original'}
                        </span>
                        <h1 className='text-3xl font-semibold text-gray-900 mt-4'>{product.name}</h1>
                    </div>
                    {/* Precio */}
                    <div className='mb-8 p-6 bg-gray-50 rounded-2xl border border-gray-100'>
                        <div className='flex items-baseline gap-2'>
                            <span className={`text-3xl font-semibold ${isOffer ? 'text-red-800' : 'text-gray-900'}`}>
                                ${priceParts.int}.<small className='text-xl'>{priceParts.decimal}</small>
                            </span>
                            {
                                isOffer && (
                                    <span className='text-xl text-gray-400 line-through'>
                                        ${product.salePrice.toFixed(2)}
                                    </span>
                                )
                            }
                        </div>
                        <div className='flex items-center gap-2 mt-2 text-green-600 font-semibold text-sm'>
                            <TruckIcon size={16} />
                            <span>Envío gratis disponible</span>
                        </div>
                    </div>
                    {/* BOTONES ACCIÓN (Desktop) */}
                    <div className='hidden lg:flex gap-4 mb-8'>
                        <div className='flex items-center bg-gray-100 rounded-xl p-1 w-32 justify-between'>
                            <button onClick={()=>setQuantity(Math.max(0, quantity - 1))} className='w-10 h-10 font-bold text-xl cursor-pointer'>-</button>
                            <span className='font-bold'>{quantity}</span>
                            <button onClick={()=>setQuantity(Math.max(0, quantity + 1))} className='w-10 h-10 font-bold text-xl cursor-pointer'>+</button>
                        </div>
                        <button className='flex-1 bg-black text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors cursor-pointer'>
                            <ShoppingCart size={20} />Añadir al carrito
                        </button>
                    </div>
                    {/* DETALLES EXTRA  */}
                    <div className='space-y-6 border-t pt-8'>
                        <div className=''>
                            <h3 className='font-bold text-gray-900 flex items-center gap-2 mb-2'>
                                <Zap size={18} className='text-yellow-500 fill-yellow-500' />
                                Descripción
                            </h3>
                            <p className='text-gray-600 text-sm leading-relaxed'>
                            {product.description}
                            </p>
                        </div>
                        <div className='grid grid-cols-1 gap-3'>
                            <div className="flex items-center gap-3 text-sm text-gray-700">
                                <CheckCircleIcon size={18} className='text-green-500' />
                                <span >Pago contra entrega disponible</span>
                            </div>
                            <div className='flex items-center gap-3 text-sm text-gray-700'>
                                <CheckCircleIcon size={18} className='text-green-500' />
                                <span>Garantía oficial de fábrica</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* BARRA FLOTANTE MOVIL */}
        <div className='lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t p-4 z-50 flex items-center gap-4 shadow-2xl'>
            <div className='flex-1 bg-black text-white h-14 rounded-2xl flex items-center justify-center font-bold gap-3'>
                <ShoppingCart size={20}/>Comprar Ahora
            </div>
        </div>
    </div>
  )
}

export default ProductDetails