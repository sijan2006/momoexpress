import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";


function Menu() {
  const [menu, setMenu] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [category, setCategory] = useState("ALL");
  const [imgLoaded, setImgLoaded] = useState(false);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderType, setOrderType] = useState("DINEIN");
  const [loading, setLoading] = useState(true);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await api.get("/menu");
        setMenu(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchMenu();
    setLoading(false);
  }, []);

  const addToCart = (item: any) => {
    const existing = cart.find(c => c.id === item.id);

    if (existing) {
      setCart(prev =>
        prev.map(c =>
          c.id === item.id
            ? { ...c, quantity: c.quantity + 1 }
            : c
        )
      );
    } else {
      setCart(prev => [...prev, { ...item, quantity: 1 }]);
    }
  };

  const increaseQuantity = (id: number) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id: number) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const filteredMenu =
    category === "ALL"
      ? menu
      : menu.filter(item => item.category === category);

      const placeOrder = async () => {
        if (cart.length === 0) return;
        setPlacingOrder(true);
      
        try {
          const orderData: any = {
            order_type: orderType,
            payment_method: "CASH",
            items: cart.map(item => ({
              menu_item_id: item.id,
              quantity: item.quantity
            }))
          };
      
          if (orderType === "HOMEDELIVERY") {
            if (!deliveryAddress.trim()) {
              alert("Please enter delivery address");
              return;
            }
            orderData.delivery_address = deliveryAddress;
          }
      
          if (orderType === "DINEIN") {
            orderData.guest_name = "Walk-in";
          }
      
          await api.post("/orders", orderData);
      
          setCart([]);
          setDeliveryAddress("");
          navigate("/my-orders");
      
        } catch (error: any) {
          console.error(error);
          alert(error.response?.data?.error || "Failed to place order");
        }finally{
          setPlacingOrder(false);
        }
      };

      return (
        <div className="min-h-screen bg-orange-50">
          <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
      
            {/* LEFT SIDE – MENU */}
            <div className="lg:col-span-3">
      
              {/* Header */}
              <h1 className="text-3xl font-bold text-gray-800 mb-4">
                Our Menu 🍜
              </h1>
      
              <p className="text-gray-600 mb-8">
                Explore authentic Nepali flavors made fresh daily.
              </p>
              <div className="flex gap-4 mb-6">
  {["DINEIN", "HOMEDELIVERY"].map(type => (
    <button
      key={type}
      onClick={() => setOrderType(type)}
      className={`px-4 py-2 rounded-full ${
        orderType === type
          ? "bg-orange-500 text-white"
          : "bg-white shadow"
      }`}
    >
      {type === "DINEIN" ? "Dine-in" : "Delivery"}
    </button>
  ))}
</div>
      
              {/* Category Filters */}
              <div className="flex gap-3 mb-8 overflow-x-auto">
                {["ALL", "Momo", "Drinks"].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`px-4 py-2 rounded-full whitespace-nowrap ${
                      category === cat
                        ? "bg-orange-500 text-white"
                        : "bg-white shadow"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {orderType === "HOMEDELIVERY" && (
  <div className="mb-6">
    <input
      type="text"
      placeholder="Enter delivery address"
      value={deliveryAddress}
      onChange={(e) => setDeliveryAddress(e.target.value)}
      className="border p-3 w-full rounded-lg shadow-sm"
      required
    />
  </div>
)}

              {loading ? (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
    {[1, 2, 3, 4].map((i) => (
      <div
        key={i}
        className="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse"
      >
        <div className="h-48 bg-orange-100"></div>
        <div className="p-5 space-y-3">
          <div className="h-4 bg-orange-100 rounded w-3/4"></div>
          <div className="h-3 bg-orange-100 rounded w-full"></div>
          <div className="h-4 bg-orange-100 rounded w-1/4"></div>
        </div>
      </div>
    ))}
  </div>
) : (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
    {/* real menu here */}
  </div>
)}
      
              {/* Menu Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {filteredMenu.map(item => (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
                  >
                    <img
                      src={
                        item.image_url ||
                        "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80"
                      }
                      alt={item.name_en}
                      loading="lazy"
                      className="w-full h-48 object-cover"
                    />
      
                    <div className="p-5">
                      <h3 className="text-lg font-semibold mb-1">
                        {item.name_en}
                      </h3>
      
                      <p className="text-sm text-gray-500 mb-3">
                        {item.description}
                      </p>
      
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-orange-500">
                          Rs. {item.price}
                        </span>
      
                        {cart.find(c => c.id === item.id) ? (
                          <div className="flex items-center gap-2">
                            <button
                              className="bg-gray-200 px-3 py-1 rounded"
                              onClick={() => decreaseQuantity(item.id)}
                            >
                              -
                            </button>
      
                            <span className="font-semibold">
                              {cart.find(c => c.id === item.id)?.quantity}
                            </span>
      
                            <button
                              className="bg-orange-500 text-white px-3 py-1 rounded"
                              onClick={() => increaseQuantity(item.id)}
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            className="bg-orange-500 text-white px-4 py-2 rounded-lg"
                            onClick={() => addToCart(item)}
                          >
                            Add
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
      
            {/* RIGHT SIDE – DESKTOP CART */}
            <div className="hidden lg:block bg-white rounded-2xl shadow-md p-6 sticky top-24 h-fit">
              <h2 className="text-xl font-bold mb-4">Your Cart</h2>
      
              {cart.length === 0 && (
                <p className="text-gray-500">Cart is empty</p>
              )}
      
              {cart.map(item => (
                <div key={item.id} className="flex justify-between mb-3">
                  <div>
                    <p className="font-medium">{item.name_en}</p>
                    <p className="text-sm text-gray-500">
                      {item.quantity} × Rs. {item.price}
                    </p>
                  </div>
                  <p className="font-semibold">
                    Rs. {item.price * item.quantity}
                  </p>
                </div>
              ))}
      
              {cart.length > 0 && (
                <>
                  <div className="border-t pt-4 mt-4 flex justify-between font-bold">
                    <span>Total</span>
                    <span>Rs. {total}</span>
                  </div>
      
                  <button
                    onClick={placeOrder}
                    className="w-full mt-4 bg-green-600 text-white py-3 rounded-lg"
                  >
                    Place Order
                  </button>
                </>
              )}
            </div>
          </div>
      
          {/* MOBILE BOTTOM CART SUMMARY */}
          {cart.length > 0 && (
            <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-md p-4 flex justify-between items-center lg:hidden">
              <div className="flex items-center gap-3">
                <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm">
                  {cart.length}
                </span>
                <p className="font-semibold">Rs. {total}</p>
              </div>
      
              <button
 onClick={placeOrder} disabled={placingOrder} className="bg-green-600 text-white px-6 py-3 rounded-lg flex items-center justify-center gap-2">
{placingOrder && (
  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
)}
{placingOrder ? "Placing..." : "Place Order"}

</button>
            </div>
          )}
        </div>
      );
          }

export default Menu;