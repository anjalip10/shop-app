type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
};

type ProductCardProps = {
    product: Product;
    addToCart: (product: Product) => void;
};

export default function ProductCard({
    product,
    addToCart
}: ProductCardProps) {
    return (
        <div className="product-card">
            <img
                src={product.image}
                alt={product.name} />
            <h3>{product.name}</h3>

            <p>${product.price}</p>

            <button
                className="btn-primary"
                onClick={() => addToCart(product)}>
                Add To Cart
            </button>
        </div>
    );
}
