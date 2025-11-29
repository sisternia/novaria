// app/components/TransactionModal.tsx
'use client';

import React, { useState, useEffect } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  transactions: any[];
}

const TransactionModal: React.FC<Props> = ({ open, onClose, transactions }) => {
  const [detail, setDetail] = useState<any | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (open) {
      setTimeout(() => setShow(true), 10);
    } else {
      setShow(false);
    }
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* BACKDROP FADE */}
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-300 ${
          show ? 'bg-opacity-50' : 'bg-opacity-0'
        }`}
        onClick={() => {
          setShow(false);
          setTimeout(() => {
            setDetail(null);
            onClose();
          }, 200);
        }}
      />

      {/* MODAL FADE + SCALE */}
      <div
        className={`relative bg-white w-full max-w-3xl rounded-lg shadow-lg p-8 z-50 transform transition-all duration-300
          ${show ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-3'}
        `}
      >
        <h2 className="text-2xl font-bold mb-6">
          {detail ? 'Chi tiết giao dịch' : 'Lịch sử giao dịch'}
        </h2>

        {/* DETAIL VIEW */}
        {detail ? (
          <div className="space-y-4 text-[15px] leading-relaxed">

            <p><strong>Truyện:</strong> {detail.title}</p>

            <p>
              <strong>Transaction Hash:</strong><br />
              <span className="break-all text-gray-700">{detail.hash}</span>
            </p>

            <p>
              <strong>From:</strong><br />
              <span className="break-all text-gray-700">{detail.from}</span>
            </p>

            <p>
              <strong>To:</strong><br />
              <span className="break-all text-gray-700">{detail.to}</span>
            </p>

            <p><strong>Value:</strong> {detail.value} ETH</p>

            <p><strong>Thời gian:</strong> {new Date(detail.time).toLocaleString()}</p>

            <button
              className="mt-6 w-full bg-black text-white py-3 rounded-md text-[16px]"
              onClick={() => setDetail(null)}
            >
              Quay lại
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              {transactions.length === 0 ? (
                <p className="text-gray-600 text-center">Chưa có giao dịch nào</p>
              ) : (
                transactions.map((tx, i) => (
                  <div
                    key={i}
                    className="border rounded-md p-4 flex items-center justify-between hover:bg-gray-50 transition"
                  >
                    <div>
                      <p className="font-semibold text-black text-[16px]">{tx.title}</p>
                      <p className="text-sm text-gray-600">{tx.value} ETH</p>
                    </div>

                    <button
                      className="px-4 py-2 text-sm bg-black text-white rounded-md hover:opacity-80 transition"
                      onClick={() => setDetail(tx)}
                    >
                      Xem chi tiết
                    </button>
                  </div>
                ))
              )}
            </div>

            <button
              className="mt-6 w-full bg-black text-white py-3 rounded-md"
              onClick={() => {
                setShow(false);
                setTimeout(() => {
                  setDetail(null);
                  onClose();
                }, 200);
              }}
            >
              Đóng
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TransactionModal;
