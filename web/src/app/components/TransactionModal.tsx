// app/components/TransactionModal.tsx
'use client';

import React, { useState } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
  transactions: any[];
}

const TransactionModal: React.FC<Props> = ({ open, onClose, transactions }) => {
  const [detail, setDetail] = useState<any | null>(null);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* FADE BACKGROUND */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={() => {
          setDetail(null);
          onClose();
        }}
      />

      {/* MAIN MODAL */}
      <div className="relative bg-white w-full max-w-3xl rounded-lg shadow-lg p-8 z-50">

        {/* TITLE */}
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

            <p>
              <strong>Thời gian:</strong> {new Date(detail.time).toLocaleString()}
            </p>

            <button
              className="mt-6 w-full bg-black text-white py-3 rounded-md text-[16px]"
              onClick={() => setDetail(null)}
            >
              Quay lại
            </button>
          </div>
        ) : (
          <>
            {/* LIST */}
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              {transactions.length === 0 ? (
                <p className="text-gray-600 text-center">Chưa có giao dịch nào</p>
              ) : (
                transactions.map((tx, i) => (
                  <div
                    key={i}
                    className="border rounded-md p-4 flex items-center justify-between hover:bg-gray-50 transition"
                  >
                    {/* LEFT SECTION */}
                    <div>
                      <p className="font-semibold text-black text-[16px]">{tx.title}</p>
                      <p className="text-sm text-gray-600">{tx.value} ETH</p>
                    </div>

                    {/* BUTTON */}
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

            {/* CLOSE */}
            <button
              className="mt-6 w-full bg-black text-white py-3 rounded-md"
              onClick={() => {
                setDetail(null);
                onClose();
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
