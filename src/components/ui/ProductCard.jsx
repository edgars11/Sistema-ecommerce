import { StarIcon, Heart, Zap, PlayCircle } from "lucide-react"
import { Link } from "react-router-dom"

const ProductCard = ({ product }) => {
    // 1. Gestion de imagen, evita errores si no hay imagen.
    const displayImage = (product.images && product.images.length > 0) ? product.images[0] : "hppts://placehold.co/300?text=No+Image";
    // 2. Lógica de precios manual(Sin utilidades externas)
    const isOffer = product.isOffer === true;
    const currentPrice = isOffer ? product.offerPrice : product.salePrice;
    const priceParts = {
        symbol: '$',
        int: Math.floor(currentPrice),
        decimal: (currentPrice % 1).toFixed(2).split('.')[1] || '00',
        full: currentPrice.toFixed(2)
    }
    const originalPrice = product.salePrice.toFixed(2);
    const hasRating = product.rating.length > 0;
    const averageRating = hasRating ? Math.round(product.rating.reduce((acc, item) => acc + item.rating, 0) / product.rating.length) : 0;
    const discountPercentage = isOffer ? Math.round(((product.salePrice - product.offerPrice) / product.salePrice) * 100) : 0;
    return (
        <Link to={`/product/${product.id}`} className="block h-full focus:outline-none group">
            <div className="bg-white rounded-xl p-3 sm:p-4 flex flex-row sm:flex-col h-full border-b border-gray-100 sm:border-none hover:shadow-lg transition-shadow duration-300">
                {/* Contenedor de imagen */}
                <div className="relative flex-shrink-0 w-[120px] sm:w-full">
                    <div className="absolute top-2 right-2 z-20 bg-white/90 p-1.5 rounded-full shadow-md sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <Heart className="w-4 h-4 text-gray-400" />
                    </div>
                    {/* Badge de descuento */}
                    {isOffer && (
                        <span className="absolute top-2 left-2 z-10 bg-red-800 text-white text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full">
                            {discountPercentage}% off
                        </span>
                    )}

                    <img src={displayImage} alt={product.name} className="w-full aspect-square object-contain rounded-lg" />
                </div>
                {/* Information product */}
                <div className="ml-4 sm:ml-0 sm:mt-3 flex flex-col flex-1">
                    <h3 className="text-[14px] sm:text-[15px] text-gray-800 font-medium leading-snug line-clamp-2 min-h-[40px]">
                        {product.name}
                    </h3>
                    {/* Rating Visual */}
                    <div className="flex items-center mt-1.5">
                        <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon
                                    key={i}
                                    size={14}
                                    fill={averageRating >= i + 1 ? "#FACC15" : "#E5E7EB"}
                                    stroke="none"
                                    className="mr-0.5"
                                />
                            ))}
                        </div>
                        <span className="text-[11px] text-gray-400 ml-2">
                            ({product.rating?.length || 0})
                        </span>
                    </div>
                    {/* Prices */}
                    <div className="mt-2 flex flex-row items-baseline gap-2 flex-wrap">
                        <div className="flex items-start">
                            <span className={`text-[22px] sm:text-xl font-bold ${isOffer ? "text-red-800" : "text-gray-900"}`}>
                                {priceParts.symbol}{priceParts.int}.
                            </span>
                            <span className={`text-xs sm:text-sm font-bold mt-1 ${isOffer ? "text-red-800" : "text-gray-900"}`}>
                                {priceParts.decimal}
                            </span>
                        </div>
                        {
                            isOffer && (
                                <span className="text-xs sm:text-sm text-gray-400 line-through font-medium">
                                    {priceParts.symbol}{originalPrice}
                                </span>
                            )
                        }
                    </div>
                    {/* Badge de Entrega / Info extra */}
                    <div className="mt-auto pt-3 flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-[9px] font-bold px-2 py-1 reounded-md border border-green-100">
                            <Zap size={10} fill="currentColor" />
                            Entrega rápida
                        </span>
                    </div>
                </div>
            </div>
        </Link>
    )
}


export default ProductCard