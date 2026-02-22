import { useState } from "react";

function ProductFilter() {
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('all');
    const [maxPrice, setMaxPrice] = useState(1000);

    const products = [
        { id: 1, name: 'Laptop', category: 'Electronics', price: 1000 },
        { id: 2, name: 'Phone', category: 'Electronics', price: 500 },
        { id: 3, name: 'Desk', category: 'Furniture', price: 300 },
        { id: 4, name: 'Chair', category: 'Furniture', price: 150 },
        { id: 5, name: 'Lamp', category: 'Furniture', price: 50 }
    ];

    const filteredProducts = products.filter(product => {
        const matchName = product.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchCategory = category === 'all' || product.category === category;
        const matchPrice = product.price <= maxPrice;
        return matchName && matchCategory && matchPrice;
    });

    const reset = () => {
        setSearchTerm('');
        setCategory('all');
        setMaxPrice(1000);
    };

    return (
        <div>
            {/* Filtres */}
            <div>
                <label>
                    Recherche :
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        placeholder="Nom du produit…"
                    />
                </label>
            </div>

            <div>
                <label>
                    Catégorie :
                    <select value={category} onChange={e => setCategory(e.target.value)}>
                        <option value="all">Toutes les catégories</option>
                        <option value="Electronics">Electronics</option>
                        <option value="Furniture">Furniture</option>
                    </select>
                </label>
            </div>

            <div>
                <label>
                    Prix maximum : {maxPrice} €
                    <input
                        type="range"
                        min={0}
                        max={1000}
                        step={50}
                        value={maxPrice}
                        onChange={e => setMaxPrice(Number(e.target.value))}
                    />
                </label>
            </div>

            <button onClick={reset}>Réinitialiser les filtres</button>

            {/* Résultats */}
            <p>{filteredProducts.length} résultat{filteredProducts.length > 1 ? 's' : ''}</p>

            <ul>
                {filteredProducts.map(product => (
                    <li key={product.id}>
                        <strong>{product.name}</strong> — {product.category} — {product.price} €
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default ProductFilter;
