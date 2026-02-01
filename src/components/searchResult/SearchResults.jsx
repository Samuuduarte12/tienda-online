import { useNavigate } from "react-router";

const SearchResults = ({ results, onSelect, onClose }) => {
    const navigate = useNavigate();

    if (!results || results.length === 0) return null;

    return (
        <div className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-b-md shadow-lg z-50 overflow-hidden max-h-96 overflow-y-auto">
            <ul>
                {results.slice(0, 5).map((product) => (
                    <li
                        key={product.id}
                        className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer border-b border-gray-100 last:border-0"
                        onClick={() => {
                            navigate(`/detalle/${product.id}`);
                            onSelect();
                        }}
                    >
                        <img
                            src={product.img}
                            alt={product.nombre}
                            className="w-10 h-10 object-cover rounded-md"
                        />
                        <div className="flex flex-col">
                            <span className="text-sm font-medium text-gray-800">{product.nombre}</span>                            
                        </div>
                    </li>
                ))}
                {results.length > 5 && (
                    <li
                        className="p-3 text-center text-xs text-[#388da8] font-semibold hover:bg-gray-50 cursor-pointer"
                        onClick={onClose}
                    >
                        Ver todos los resultados ({results.length})
                    </li>
                )}
            </ul>
        </div>
    );
};

export default SearchResults;
