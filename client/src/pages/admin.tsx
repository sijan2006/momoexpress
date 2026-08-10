import { useEffect, useState } from "react";
import api from "../services/api";
import PageContainer from "../components/pageContainer";

function Admin() {
  const [activeTab, setActiveTab] = useState<"orders" | "menu">("orders");
  const [orders, setOrders] = useState<any[]>([]);
  const [menu, setMenu] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");

  // New item form state
  const [newItem, setNewItem] = useState({
    name_en: "",
    name_np: "",
    price: "",
    category: "",
    description: "",
  });

  useEffect(() => {
    fetchOrders();
    fetchMenu();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchMenu = async () => {
    try {
      const res = await api.get("/menu");
      setMenu(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: number, status: string) => {
    try {
      await api.patch(`/orders/${id}/status`, { status });

      setOrders((prev) =>
        prev.map((order) =>
          order.id === id ? { ...order, order_status: status } : order
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const toggleAvailability = async (id: number) => {
    try {
      const res = await api.patch(`/menu/${id}/toggle`);

      setMenu((prev) =>
        prev.map((item) =>
          item.id === id ? res.data : item
        )
      );
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await api.post("/menu", {
        ...newItem,
        price: parseFloat(newItem.price),
      });

      setNewItem({
        name_en: "",
        name_np: "",
        price: "",
        category: "",
        description: "",
      });

      fetchMenu();
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;


  const totalOrders = orders.length;

const activeOrders = orders.filter(
  order => order.order_status !== "COMPLETED"
).length;

const completedOrders = orders.filter(
  order => order.order_status === "COMPLETED"
).length;

  return (
    
      <PageContainer>
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
  <div className="bg-white shadow rounded p-4 text-center">
    <p className="text-gray-500 text-sm">Total Orders</p>
    <p className="text-2xl font-bold">{totalOrders}</p>
  </div>

  <div className="bg-yellow-100 rounded p-4 text-center">
    <p className="text-gray-700 text-sm">Active Orders</p>
    <p className="text-2xl font-bold">{activeOrders}</p>
  </div>

  <div className="bg-green-100 rounded p-4 text-center">
    <p className="text-gray-700 text-sm">Completed Orders</p>
    <p className="text-2xl font-bold">{completedOrders}</p>
  </div>
</div>
      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          className={`px-4 py-2 rounded ${
            activeTab === "orders"
              ? "bg-blue-600 text-white"
              : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("orders")}
        >
          Orders
        </button>

        <button
          className={`px-4 py-2 rounded ${
            activeTab === "menu"
              ? "bg-blue-600 text-white"
              : "bg-gray-200"
          }`}
          onClick={() => setActiveTab("menu")}
        >
          Menu Management
        </button>
      </div>


      {/* Orders Tab */}
      {activeTab === "orders" && (

        
        <div>
          <div className="flex gap-3 mb-4 overflow-x-auto pb-2">
  {["ALL", "NEW", "PREPARING", "COMPLETED"].map(status => (
    <button
      key={status}
      onClick={() => setFilter(status)}
      className={`px-3 py-1 rounded whitespace-nowrap ${
        filter === status
          ? "bg-blue-600 text-white"
          : "bg-gray-200"
      }`}
    >
      {status}
    </button>
  ))}
</div>
          {orders
  .filter(order => {
    if (filter === "ALL") return true;
    return order.order_status === filter;
  })
  .map((order) => (
            <div
              key={order.id}
              className="border p-4 mb-4 rounded bg-white"
            >
              <h2 className="font-semibold">
                Order #{order.id}
              </h2>

              <p>
                Customer:{" "}
                {order.User?.name ||
                  order.guest_name ||
                  "Guest"}
              </p>

              <p>Status: {order.order_status}</p>
              <p>Total: Rs. {order.order_amount}</p>

              <div className="mt-2">
                {order.OrderItems?.map((item: any) => (
                  <p key={item.id}>
                    {item.MenuItem?.name_en} × {item.quantity}
                  </p>
                ))}
              </div>

              <div className="mt-3 space-x-2">
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                  onClick={() =>
                    updateStatus(order.id, "PREPARING")
                  }
                >
                  Preparing
                </button>

                <button
                  className="bg-green-600 text-white px-3 py-1 rounded"
                  onClick={() =>
                    updateStatus(order.id, "COMPLETED")
                  }
                >
                  Completed
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Menu Management Tab */}
      {activeTab === "menu" && (
        <div>
          {/* Add New Item */}
          <form
            onSubmit={handleAddItem}
            className="border p-4 mb-6 rounded bg-white"
          >
            <h2 className="font-semibold mb-3">
              Add New Menu Item
            </h2>

            <input
              placeholder="English Name"
              className="border p-2 w-full mb-2"
              value={newItem.name_en}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  name_en: e.target.value,
                })
              }
              required
            />

            <input
              placeholder="Nepali Name"
              className="border p-2 w-full mb-2"
              value={newItem.name_np}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  name_np: e.target.value,
                })
              }
              required
            />

            <input
              placeholder="Price"
              type="number"
              className="border p-2 w-full mb-2"
              value={newItem.price}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  price: e.target.value,
                })
              }
              required
            />

            <input
              placeholder="Category"
              className="border p-2 w-full mb-2"
              value={newItem.category}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  category: e.target.value,
                })
              }
              required
            />

            <textarea
              placeholder="Description"
              className="border p-2 w-full mb-3"
              value={newItem.description}
              onChange={(e) =>
                setNewItem({
                  ...newItem,
                  description: e.target.value,
                })
              }
            />

            <button
              type="submit"
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Add Item
            </button>
          </form>

          {/* Existing Menu Items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {menu.map((item) => (
              <div
                key={item.id}
                className={`border p-4 rounded ${
                  item.isavailable
                    ? "bg-white"
                    : "bg-gray-100 opacity-70"
                }`}
              >
                <h3 className="font-semibold">
                  {item.name_en}
                </h3>
                <p>Rs. {item.price}</p>

                <p>
                  Status:{" "}
                  {item.isavailable
                    ? "Available"
                    : "Unavailable"}
                </p>

                <button
                  className={`mt-2 px-3 py-1 rounded ${
                    item.isavailable
                      ? "bg-red-500 text-white"
                      : "bg-green-600 text-white"
                  }`}
                  onClick={() =>
                    toggleAvailability(item.id)
                  }
                >
                  {item.isavailable
                    ? "Disable"
                    : "Enable"}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      </PageContainer>
    
  );
}

export default Admin;