const { useState, useEffect } = React;

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const addToCart = (product) => {
    if (cart.find((item) => item.id === product.id)) {
      alert("Item already added to the cart");
      return;
    }
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div>
      <nav className="bg-blue-600 p-4 flex justify-between items-center text-white">
        <h1 className="text-xl font-bold">Fake Store</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg shadow-md font-medium hover:bg-gray-200"
        >
          Cart ({cart.length})
        </button>
      </nav>

      <div className="container mx-auto px-4 py-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white p-4 rounded-xl shadow-md flex flex-col"
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-40 object-contain mx-auto"
              />
              <h2 className="text-md font-semibold mt-3 line-clamp-2">
                {product.title}
              </h2>
              <p className="text-gray-700 mt-2 font-bold">${product.price}</p>
              <button
                onClick={() => addToCart(product)}
                className="bg-blue-600 text-white mt-auto px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-xl w-96 max-h-[80vh] overflow-y-auto shadow-lg">
            <h2 className="text-xl font-bold mb-4">Your Cart</h2>

            {cart.length === 0 ? (
              <p className="text-gray-600">No items in cart</p>
            ) : (
              <ul className="space-y-4">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="flex justify-between items-center border-b pb-2"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-12 w-12 object-contain"
                      />
                      <p className="font-medium">{item.title}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 font-semibold hover:underline"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setIsModalOpen(false)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
