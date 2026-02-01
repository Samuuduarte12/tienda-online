import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import CartWidget from '../cartWidget/CartWidget';
import NavDropdownOpen from '../navBar/NavDropdownOpen';
import SearchResults from '../searchResult/SearchResults';
import { useAppContext } from '../../context/context';

function Navbar() {
  const [navDropdownOpen, setNavDropdownOpen] = useState(false);
  const { search, setSearch, filtroProductos } = useAppContext();
  const navigate = useNavigate();

  const handleSearch = () => {
    if (search.trim()) {
      navigate(`/busqueda/${search}`);
      setSearch(''); // Opcional: limpiar búsqueda al navegar
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className='bg-white/90 flex flex-col pt-3 pb-2 px-3 md:px-14 font-semibold w-full backdrop-blur-sm shadow-md gap-4 relative z-50'>
      {/* Primera fila: Logo, Buscador, Carrito */}
      <div className='flex justify-between items-center w-full'>
        {/* Logo */}
        <Link to="/" className='shrink-0'>
          <h1 className='text-xl md:text-3xl font-bold text-[#388da8]' style={{ fontFamily: 'Righteous' }}>
            TrendyLooks
          </h1>
        </Link>

        {/* Buscador de productos */}
        <div className='flex mx-2 md:mx-8 md:w-1/2 items-center relative'>
          <input
            type="text"
            placeholder="Buscar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            className={`w-full border border-gray-300 py-1 md:py-2 px-3 md:px-4 focus:outline-none  text-xs md:text-sm text-gray-700 ${search && filtroProductos?.length > 0 ? "rounded-t-md rounded-b-none focus:border-[#388da8] focus:border-b-gray-200" : "rounded-md focus:border-[#388da8]"}`}
          />
          <button
            onClick={handleSearch}
            className='absolute right-2 md:right-3 text-gray-500 hover:text-[#388da8] cursor-pointer'
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          {/* Resultados de búsqueda en vivo */}
          {search && (
            <SearchResults
              results={filtroProductos}
              onSelect={() => setSearch('')}
              onClose={handleSearch}
            />
          )}
        </div>

        {/* Carrito */}
        <div className='shrink-0 text-xl'>
          <Link to="/cart">
            <CartWidget />
          </Link>
        </div>
      </div>

      {/* Buscador móvil (se muestra solo en móvil debajo de la primera fila si es necesario, o lo integramos arriba si cabe) 
          En este diseño lo oculto en móvil por espacio o lo dejo visible si el usuario lo pide. 
          Por ahora, para cumplir "doble fila", pondré el buscador visible en desktop. Pude haber puesto un buscador responsive.
      */}

      {/* Segunda fila: Categorías (y Links) */}
      <div className='w-full flex justify-center items-center text-sm md:text-base'>
        <ul className='flex justify-center items-center gap-6 md:gap-16 text-gray-700' style={{ fontFamily: 'Poppins' }}>
          <li
            className='relative'
            onMouseEnter={() => setNavDropdownOpen(true)}
            onMouseLeave={() => setNavDropdownOpen(false)}
          >
            <span className='relative cursor-pointer hover:text-[#388da8]'>Categorias</span>
            {navDropdownOpen && (
              <NavDropdownOpen setNavDropdownOpen={setNavDropdownOpen} />
            )}
          </li>
          <Link to="/" className='hover:text-[#388da8]'>
            Ofertas
          </Link>
        </ul>
      </div>
    </div>
  )
}

export default Navbar;