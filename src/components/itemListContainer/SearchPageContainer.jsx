import { useParams } from 'react-router';
import { useAppContext } from '../../context/context';
import Spinner from '../spinner/Spinner';
import Item from '../item/Item';

function SearchPageContainer() {
    const { query } = useParams();
    const { productos, loading } = useAppContext();

    // Filtrar productos basado en la query de la URL
    // Asumimos que 'productos' tiene todos los productos. Si no, habría que usar lógica de búsqueda aquí.
    // Pero el context ya tiene 'filtroProductos' basado en el estado 'search', 
    // aqui sin embargo venimos de una URL param, así que filtraremos manualmente o actualizaremos el estado.
    // Para ser consistentes con la navegación, filtraremos directamente aquí usando el param.

    const filteredProducts = productos
        ? productos.filter(p => p.nombre.toLowerCase().includes(query.toLowerCase()))
        : [];

    return (
        loading ?
            <div className='md:mt-10 bg-white min-h-screen flex justify-center items-center'>
                <Spinner />
            </div>
            :
            <div className='bg-white min-h-screen text-center md:mt-10 md:p-5 relative'>
                <div className='py-10 font-bold'>
                    <h1 className='text-2xl md:text-4xl pt-4 pb-2 text-gray-700'>
                        Resultados para: <span className='text-[#388da8]'>"{query}"</span>
                    </h1>
                    <p className="text-gray-500">{filteredProducts.length} productos encontrados</p>
                </div>

                {filteredProducts.length > 0 ? (
                    <div className='grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 px-5 md:px-20 justify-center items-center relative'>
                        {filteredProducts.map(producto => (
                            <Item
                                key={producto.id}
                                producto={producto}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="py-20 text-gray-500">
                        <p className="text-xl">No se encontraron productos que coincidan con tu búsqueda.</p>
                    </div>
                )}
            </div>
    )
}

export default SearchPageContainer;
