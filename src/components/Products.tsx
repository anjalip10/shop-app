import ProductCard from "./ProductCard.js";

type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
};

type ProductsProps = {
    items: Product[];
    addToCart: (product: Product) => void;
};


export default function Products({
    items,
    addToCart
}: ProductsProps) {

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
