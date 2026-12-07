import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";



function FeaturedItems() {
  const [items, setItems] = useState<any[]>([]);
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await api.get("/menu");
        // Take first 3 items as featured
        setItems(res.data.slice(0, 3));
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchItems();
  }, []);

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
          Popular Dishes
        </h2>
        {isLoading && (
  <div role="status" className="flex items-center justify-center gap-3 py-12 text-gray-600">
    <span
      aria-hidden="true"
      className="h-6 w-6 rounded-full border-2 border-orange-200 border-t-orange-600 motion-safe:animate-spin"
    />
    <span>Loading popular dishes…</span>
  </div>
)}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="border rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={
                  item.image_url ||
                  "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80"
                }
                alt={item.name_en}
                className="w-full h-48 object-cover"
              />

              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {item.name_en}
                </h3>

                <p className="text-gray-500 text-sm mb-3">
                  {item.description}
                </p>

                <div className="flex justify-between items-center">
                  <span className="font-bold text-orange-500">
                    Rs. {item.price}
                  </span>

                  <button
                    onClick={() => navigate("/menu")}
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition"
                  >
                    Order
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => navigate("/menu")}
            className="text-orange-500 hover:underline font-semibold"
          >
            View Full Menu →
          </button>
        </div>
      </div>
    </section>
  );
}

export default FeaturedItems;