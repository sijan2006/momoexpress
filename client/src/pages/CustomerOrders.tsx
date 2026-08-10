import { useEffect, useState } from "react";
import api from "../services/api";
import PageContainer from "../components/pageContainer";

function CustomerOrders() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get("/orders");
        setOrders(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="min-h-screen bg-orange-50 py-10 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          My Active Orders
        </h1>
  
        {orders.length === 0 && (
          <div className="bg-white rounded-2xl shadow-md p-6 text-center">
            <p className="text-gray-500">
              No active orders right now.
            </p>
          </div>
        )}
  
        {orders.map(order => (
          <div
            key={order.id}
            className="bg-white rounded-2xl shadow-md p-6 mb-6"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">
                Order #{order.id}
              </h2>
  
              <span
                className={`px-3 py-1 text-sm rounded-full ${
                  order.order_status === "NEW"
                    ? "bg-yellow-100 text-yellow-700"
                    : order.order_status === "PREPARING"
                    ? "bg-blue-100 text-blue-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {order.order_status}
              </span>
            </div>
  
            {/* Order Info */}
            <div className="text-sm text-gray-600 mb-4">
              <p>
                <strong>Order Type:</strong> {order.order_type}
              </p>
  
              {order.delivery_address && (
                <p>
                  <strong>Delivery Address:</strong>{" "}
                  {order.delivery_address}
                </p>
              )}
  
              {order.table_number && (
                <p>
                  <strong>Table:</strong> {order.table_number}
                </p>
              )}
            </div>
  
            {/* Items */}
            <div className="border-t pt-4">
              {order.OrderItems?.map((item: any) => (
                <div
                  key={item.id}
                  className="flex justify-between text-sm mb-2"
                >
                  <span>
                    {item.MenuItem?.name_en}
                  </span>
                  <span>
                    × {item.quantity}
                  </span>
                </div>
              ))}
            </div>
  
            {/* Total */}
            <div className="border-t mt-4 pt-4 flex justify-between font-bold">
              <span>Total</span>
              <span>Rs. {order.order_amount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomerOrders;