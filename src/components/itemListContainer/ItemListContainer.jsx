import { Link, useNavigate, useParams } from 'react-router';
import { useAppContext } from '../../context/context';
import Spinner from '../spinner/Spinner';
import Item from '../item/Item';
import Hero from '../hero/Hero';

function ItemListContainer({ greeTings, greeTings2 }) {
  const { categoria } = useParams();
  const { productos, filtroProductos, loading } = useAppContext();
  const navigate = useNavigate();

  return (
    loading ?
      <div className='md:mt-10 bg-white min-h-screen flex justify-center items-center'>
        <Spinner />
      </div>
      :
      <div className='bg-white min-h-screen text-center  md:p-0 relative'>
        {/* Show Hero only on Home (no category selected) */}
        {!categoria && <Hero />}

        {/* Show Greetings only on Category pages */}
        {categoria && (
          <div className='font-bold'>
            <h1 className='text-2xl md:text-5xl pt-4 pb-2 text-gray-700 capitalize focus-in-contract-bck'>
              {categoria}
            </h1>
            <p className='text-sx px-5 md:px-0 md:text-xl text-gray-500 text-focus-in'>Explora nuestra colección de {categoria}</p>
          </div>
        )}

        {/* Horizontal Banner */}
        <div className='max-w-7xl px-6 mt-4 md:mt-6 mb-14 mx-10' >
          <div className='relative w-full h-[100px] md:h-[200px] rounded-2xl overflow-hidden shadow-lg group cursor-pointer' onClick={() => navigate('/categoria/remeras')}>
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2574&auto=format&fit=crop"
              alt="Fashion Banner"
              className='w-full h-full object-cover transition-transform duration-700 transform group-hover:scale-105'
            />
            <div className='absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-white'>
              <h2 className='text-3xl md:text-5xl font-bold mb-2' style={{ fontFamily: 'Righteous' }}>ESTILO URBANO</h2>
              <p className='text-lg md:text-xl font-light'>Renueva tu look esta temporada</p>
            </div>
          </div>
        </div>

        {/* Productos Más Vendidos Section */}
        <div className='bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-2 px-6 mx-16 mb-14'>
          <div className='flex justify-between items-center'>
            <div>
              <h3 className='text-xl md:text-2xl font-bold text-gray-800' style={{ fontFamily: 'Righteous' }}>
                Más Vendidos
              </h3>
            </div>
            <p className='text-gray-500 text-md'>Los favoritos de nuestros clientes</p>
          </div>
          <div>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
              {productos ? productos.slice(4, 8).map(product => (
                <div key={product.id} className="transform hover:-translate-y-2 transition duration-300">
                  <Item producto={product} />
                </div>
              )) : null}
            </div>
          </div>
        </div>

        {/* Main Product Grid - Add title if on home to separate from Hero offers */}
        {!categoria && (
          <h2 className="text-3xl font-bold text-gray-800 mb-8 mt-10" style={{ fontFamily: 'Righteous' }}>
            Todos los Productos
          </h2>
        )}

        <div className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-5 md:px-6 mx-5 justify-center items-center relative pb-20'>
          {
            (categoria
              ? filtroProductos.filter(e => e.categoria === categoria)
              : productos
            ).map(producto => (
              <Item
                key={producto.id}
                producto={producto}
              />
            ))
          }
        </div>
      </div>
  )
}

export default ItemListContainer;
