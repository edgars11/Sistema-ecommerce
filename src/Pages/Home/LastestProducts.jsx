import React from 'react'
import Title from '../../components/ui/Title'
import ProductCard from '../../components/ui/ProductCard'
import { staticProducts } from '../../data/products'

export const LastestProducts = () => {

    return (
        <section className='mt-[40px] mb-0' aria-labelledby='lastest-products-title'>
            <div className='max-w-[1450px] mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='bg-gray-100 rounded-2xl py-[15px] px-3 sm:px-6 relative'>
                    <header className='mb-8'>
                        <Title
                            id="lastest-products-title"
                            title="Productos Destacados"
                            href='/shop'
                            variant='home'
                        />
                    </header>
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-0 sm:gap-6'> 
                        {staticProducts.map((producto) =>(
                            <div key={producto.id} className='bg-white sm:bg-transparent border-b border-gray-200 last:border-b-0 sm:border-none px-4 sm:px-0'>
                                <ProductCard product={producto}/>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
