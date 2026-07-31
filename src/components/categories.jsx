import { Link } from "react-router-dom";

export default function Categories({ category }) {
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