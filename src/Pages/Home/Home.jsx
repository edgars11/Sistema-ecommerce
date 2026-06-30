import React from 'react'
import Hero from './Hero'
import { CategoriesCarousel } from './CategoriesCarousel';
import { LastestProducts } from './LastestProducts';
import OurSpecs from './OurSpecs';

export const Home = () => {
    return (
        <div>
            <Hero />
            <CategoriesCarousel />
            <LastestProducts />
            <LastestProducts />
            <OurSpecs />
        </div>
    )
}
