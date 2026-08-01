import { Link } from "react-router-dom";


type Category = {
    id: number;
    title: string;
    description: string;
    image: string;
};

type CategoriesProps = {
    category: Category;
};

export default function Categories({ category }: CategoriesProps) {
    return (
        <div className="category-card">
            <div className="category-media">
                <img src={category.image} alt={category.title} />
                <Link to={`/category/${category.id}`} className="category-explore-link">
                    <button>Explore</button>
                </Link>
            </div>
            <h2>{category.title}</h2>
            <p>{category.description}</p>
        </div>
    );
}