type CartItem = {
    id: number;
    name: string;
    price: number;
    quantity: number;
};

type CartProps = {
    items: CartItem[];
    deleteFromCart: (id: number) => void;
};

export default function Cart({ items, deleteFromCart }: CartProps) {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <div className="cart">
            <h2>Shopping Cart</h2>
            {items.length === 0 ? (
                <p>Cart is empty</p>
            ) : (
                items.map((item) => (
                    <div key={item.id}>
                        <p>
                            {item.name} - ${item.price}
                            {item.quantity > 1 ? ` x ${item.quantity}` : ""}
                        </p>
                        <button
                            className="del-but"
                            onClick={() => deleteFromCart(item.id)}
                        >
                            Delete
                        </button>
                    </div>
                ))
            )}
            <h3>Total: ${total}</h3>
        </div>
    );
}
