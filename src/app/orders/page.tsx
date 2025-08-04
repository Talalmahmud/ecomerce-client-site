"use client";

import { Metadata } from "next";
import { useSelector } from "react-redux";
import { RootState } from "@/lib/store";
import Link from "next/link";
import { format } from "date-fns";

const OrdersPage = () => {
  const { orders } = useSelector((state: RootState) => state.orders);

  if (orders.length === 0) {
    return (
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h1 className="text-2xl font-bold mb-4">No Orders Found</h1>
            <p className="mb-6">You haven't placed any orders yet.</p>
            <Link
              href="/"
              className="inline-block bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-700"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Your Orders</h1>
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="py-3 px-4 text-left">Order ID</th>
                  <th className="py-3 px-4 text-left">Date</th>
                  <th className="py-3 px-4 text-left">Customer</th>
                  <th className="py-3 px-4 text-left">Items</th>
                  <th className="py-3 px-4 text-left">Total</th>
                  <th className="py-3 px-4 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b">
                    <td className="py-4 px-4">
                      <Link
                        href={`/orders/${order.id}`}
                        className="text-blue-600 hover:underline"
                      >
                        {order.id}
                      </Link>
                    </td>
                    <td className="py-4 px-4">
                      {format(new Date(order.date), "MMM dd, yyyy")}
                    </td>
                    <td className="py-4 px-4">{order.customerName}</td>
                    <td className="py-4 px-4">
                      {order.items.reduce(
                        (total, item) => total + item.quantity,
                        0
                      )}
                    </td>
                    <td className="py-4 px-4">
                      ${order.totalAmount.toFixed(2)}
                    </td>
                    <td className="py-4 px-4">
                      <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        Completed
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrdersPage;
