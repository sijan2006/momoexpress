import { Truck, Leaf, ShieldCheck } from "lucide-react";

function WhyUs() {
  return (
    <section className="py-16 px-6 bg-orange-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-12">
          Why Choose Us?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Fast Delivery */}
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
            <Truck className="mx-auto text-orange-500 mb-4" size={40} />
            <h3 className="text-xl font-semibold mb-2">
              Fast Delivery
            </h3>
            <p className="text-gray-600">
              Hot and fresh food delivered to your doorstep quickly.
            </p>
          </div>

          {/* Fresh Ingredients */}
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
            <Leaf className="mx-auto text-green-500 mb-4" size={40} />
            <h3 className="text-xl font-semibold mb-2">
              Fresh Ingredients
            </h3>
            <p className="text-gray-600">
              We use high-quality, locally sourced ingredients daily.
            </p>
          </div>

          {/* Hygiene */}
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
            <ShieldCheck className="mx-auto text-blue-500 mb-4" size={40} />
            <h3 className="text-xl font-semibold mb-2">
              Hygienic Kitchen
            </h3>
            <p className="text-gray-600">
              Clean, safe, and carefully prepared meals every time.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default WhyUs;