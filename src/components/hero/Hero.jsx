import { useState, useEffect } from 'react';
import Item from '../item/Item';
import { useAppContext } from '../../context/context';
import { Link } from 'react-router';

const Hero = () => {
    const { productos } = useAppContext();
    const [currentSlide, setCurrentSlide] = useState(0);    

    // Placeholder images for the slider
    const slides = [
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop"
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, [currentSlide, slides.length]);

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    };

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    // Get 4 random or first 4 products for "Ofertas"
    // Assuming the first 4 are offers for now, or randomize
    const offerProducts = productos ? productos.slice(0, 4) : [];

    return (
        <div className='relative w-full'>
            {/* Slider Background */}
            <div className='relative h-[600px] md:h-[700px] w-full overflow-hidden'>
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        <img
                            src={slide}
                            alt={`Slide ${index + 1}`}
                            className='w-full h-full object-cover brightness-[0.6]' // Darken image slightly for contrast
                        />
                    </div>
                ))}

                {/* Botones de Navegación (Flechas) */}
                <button
                    onClick={prevSlide}
                    className='absolute top-2/5 left-4 md:left-8 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-2 md:p-3 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110'
                    aria-label="Anterior"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 md:w-6 md:h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                </button>
                <button
                    onClick={nextSlide}
                    className='absolute top-2/5 right-4 md:right-8 transform -translate-y-1/2 z-20 bg-white/20 hover:bg-white/40 text-white p-2 md:p-3 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110'
                    aria-label="Siguiente"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5 md:w-6 md:h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                </button>

                {/* Indicadores (Puntos) */}
                <div className='absolute bottom-36 md:bottom-64 left-1/2 transform -translate-x-1/2 z-20 flex gap-3'>
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`h-2 rounded-full transition-all duration-500 ease-out ${index === currentSlide ? 'bg-white w-8' : 'bg-white/50 w-2 hover:bg-white/80'
                                }`}
                            aria-label={`Ir a slide ${index + 1}`}
                        />
                    ))}
                </div>
            </div>

            {/* Floating Offer Products Section */}
            {/* This section overlaps the bottom of the slider */}
            <div className='relative z-20 -mt-32 md:-mt-60 px-4 max-w-7xl mx-auto'>
                <div className='bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-2 px-4 mx-5'>
                    <div className='flex justify-between items-center'>
                        <div>
                            <h3 className='text-xl md:text-xl font-bold text-gray-800' style={{ fontFamily: 'Righteous' }}>
                                Ofertas Especiales
                            </h3>
                        </div>
                        <p className='text-gray-500 text-sm'>No te pierdas estos descuentos exclusivos</p>
                        <Link to="/categoria/ofertas" className='text-[#388da8] font-semibold hover:underline hidden md:block'>
                            Ver todas las ofertas &rarr;
                        </Link>
                    </div>
                </div>
                <div>
                    <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
                        {offerProducts.map(product => (
                            <div key={product.id} className="transform hover:-translate-y-2 transition duration-300">
                                <Item producto={product} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>            
        </div >
    );
};

export default Hero;
