import Categories from "./categories";
import categoryItems from "../data/categories.json";

function Home() {
  return (<>
    <div className="welcome">
      <h1>Welcome to our Online Store</h1>
      <p>Browse our latest products and enjoy great deals.</p>
    </div>

    <div className="home">
      {categoryItems.map(category => (
        <Categories
          key={category.id}
          category={category}
        />
      ))}
    </div>
    <div className="welcome">
      <button className="learn-btn">
        Explore More
      </button>
    </div>
  </>
  );
}

export default Home;