import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="bg-orange-50 py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10">
        
        {/* Left Side */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight mb-6">
            Fresh, Hot & Delivered Fast 🍽️
          </h1>

          <p className="text-gray-600 text-lg mb-6">
            Authentic Nepali flavors made daily with fresh ingredients.
            Taste the tradition in every bite.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigate("/menu")}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg shadow-md transition"
            >
              Order Now
            </button>

            <button
              onClick={() => navigate("/menu")}
              className="border border-orange-500 text-orange-500 hover:bg-orange-100 px-6 py-3 rounded-lg transition"
            >
              Explore Menu
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80"
            alt="Food"
            className="rounded-2xl shadow-xl w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;