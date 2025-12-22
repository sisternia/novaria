// app/components/TransactionModal.tsx
'use client';

import React, { useEffect, useState } from 'react';

interface Tx {
  title: string;
  hash: string;
  from: string;
  to: string;
  value: string;
  time: number;
}

interface Props {
  open: boolean;
  onClose: () => void;
}

const TransactionModal: React.FC<Props> = ({ open, onClose }) => {
  const [transactions, setTransactions] = useState<Tx[]>([]);
  const [detail, setDetail] = useState<Tx | null>(null);

  useEffect(() => {
    if (open) {
      const data = JSON.parse(localStorage.getItem('transactions') || '[]');
      setTransactions(data);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white w-full max-w-3xl rounded-lg p-8 z-50">

        <h2 className="text-2xl font-bold mb-6">
          {detail ? 'Chi tiết giao dịch' : 'Lịch sử giao dịch'}
        </h2>

        {detail ? (
          <div className="space-y-4 text-sm">
            <p><b>Truyện:</b> {detail.title}</p>
            <p><b>Hash:</b><br />{detail.hash}</p>
            <p><b>From:</b><br />{detail.from}</p>
            <p><b>To:</b><br />{detail.to}</p>
            <p><b>Value:</b> {detail.value} ETH</p>
            <p><b>Thời gian:</b> {new Date(detail.time).toLocaleString()}</p>
            <button className="w-full bg-black text-white py-3 rounded" onClick={() => setDetail(null)}>
              Quay lại
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {transactions.length === 0 && <p className="text-center text-gray-500">Chưa có giao dịch</p>}
              {transactions.map((tx, i) => (
                <div key={i} className="border p-4 rounded flex justify-between">
                  <div>
                    <p className="font-semibold">{tx.title}</p>
                    <p className="text-sm text-gray-600">{tx.value} ETH</p>
                  </div>
                  <button className="bg-black text-white px-4 py-2 rounded" onClick={() => setDetail(tx)}>
                    Xem
                  </button>
                </div>
              ))}
            </div>
            <button className="mt-6 w-full bg-black text-white py-3 rounded" onClick={onClose}>
              Đóng
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TransactionModal;
