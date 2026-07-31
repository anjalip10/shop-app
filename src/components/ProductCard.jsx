export default function ProductCard({
    product,
    addToCart
}) {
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
