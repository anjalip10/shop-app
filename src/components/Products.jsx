import ProductCard from "./ProductCard";

export default function Products({
    items,
    addToCart
}) {

    return (<>
        <h1 className="welcome">Select Your Choice</h1>
        <div className="products">
            {items.map(product => (
                <ProductCard
                    key={product.id}
                    product={product}
                    addToCart={addToCart}
                />
            ))
            }
        </div>
    </>
    );
}
