'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface Order {
  title: string;
  hash: string;
  from: string;
  value: string;
  time: number;
}

const AdminPage: React.FC = () => {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [totalRevenue, setTotalRevenue] = useState<string>('0');

  useEffect(() => {
    const isAdmin = localStorage.getItem('admin');
    if (!isAdmin) {
      router.push('/pages/Login');
    }
  }, [router]);

  // LOAD ORDERS + CALC TOTAL
  useEffect(() => {
    const data: Order[] = JSON.parse(
      localStorage.getItem('transactions') || '[]'
    );
    setOrders(data);

    const total = data.reduce(
      (sum, o) => sum + parseFloat(o.value),
      0
    );
    setTotalRevenue(total.toFixed(4));
  }, []);

  const logout = () => {
    localStorage.removeItem('admin');
    router.push('/pages/Login');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button
          onClick={logout}
          className="px-4 py-2 bg-black text-white rounded"
        >
          Đăng xuất
        </button>
      </div>

      {/* TOTAL REVENUE */}
      <div className="bg-white rounded shadow p-4 mb-6">
        <h2 className="text-lg font-semibold mb-2">Tổng doanh thu</h2>
        <p className="text-2xl font-bold">{totalRevenue} ETH</p>
        <p className="text-sm text-gray-500">
          (Tính từ giao dịch đã thanh toán)
        </p>
      </div>

      {/* ORDERS */}
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left px-4 py-3">Truyện</th>
              <th className="text-left px-4 py-3">Người mua</th>
              <th className="text-left px-4 py-3">Số tiền</th>
              <th className="text-left px-4 py-3">Thời gian</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center py-6 text-gray-500">
                  Chưa có đơn hàng
                </td>
              </tr>
            )}

            {orders.map((o, i) => (
              <tr key={i} className="border-t">
                <td className="px-4 py-3 font-medium">{o.title}</td>
                <td className="px-4 py-3 break-all">{o.from}</td>
                <td className="px-4 py-3">{o.value} ETH</td>
                <td className="px-4 py-3">
                  {new Date(o.time).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPage;
