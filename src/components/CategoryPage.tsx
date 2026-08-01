import { Link, useParams } from "react-router-dom";
import categories from "../data/categories.json";
import productItems from "../data/products.json";
import ProductCard from "./ProductCard";
import Cart from "./Cart";
import type { Product, CartItem } from "../types/types";

type CategoryPageProps = {
    addToCart: (product: Product) => void;
    cart: CartItem[];
    deleteFromCart: (id: number) => void;
};

export default function CategoryPage({
    addToCart,
    cart,
    deleteFromCart }: CategoryPageProps) {
    const { id } = useParams();
    const category = categories.find((item) => item.id === Number(id));

    if (!category) {
        return (
            <div className="welcome">
                <h1>Category not found</h1>
                <p>The page you requested does not exist.</p>
                <Link to="/home">
                    <button className="learn-btn">Back to Home</button>
                </Link>
            </div>
        );
    }

    const visibleProducts = productItems.filter(
        (product) => product.category === category.title
    );

    return (
        <div className="welcome">
            <h1>{category.title}</h1>
            {/* <img src={category.image} alt={category.title} /> */}
            <p>{category.description}</p>



            <div className="products">
                {visibleProducts.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        addToCart={addToCart}
                    />
                ))}
            </div>

            <div className="category-cart">
                <Cart items={cart} deleteFromCart={deleteFromCart} />
            </div>

            <Link to="/home">
                <button className="learn-btn">Back to Home</button>
            </Link>
        </div>
    );
}
