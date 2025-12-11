// File: src/app/components/CardItem.tsx
'use client';

import React, { useState } from 'react';
import { BookOpenIcon, EyeIcon, HeartIcon } from '@heroicons/react/24/outline';
import Web3 from 'web3';
import { firebaseService } from '../services/firebase';
import { useToast } from './ToastProvider';

interface CardBookProps {
  image: string;
  title: string;
  chapters: number;
  views: number;
  follows: number;
  className?: string;
  imageClassName?: string;
  showChapter?: boolean;
  horizontal?: boolean;
}

const SELLER_ADDRESS = '0xf39fd6e51aad88f6f4ce6ab8827279cfffb92266';
const BOOK_PRICE_ETH = '1';

const CardBook: React.FC<CardBookProps> = ({
  image,
  title,
  chapters,
  views,
  follows,
  className,
  imageClassName,
  showChapter = false,
  horizontal = false,
}) => {
  const [hoverPrice, setHoverPrice] = useState(false);
  const [isBuying, setIsBuying] = useState(false);
  const { showToast } = useToast();

  const handleBuy = async () => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      showToast("Bạn cần đăng nhập trước khi mua", "error");
      return;
    }
  
    const user = JSON.parse(storedUser);
  
    const wallet = localStorage.getItem('walletAccount');
    if (!wallet) {
      showToast("Bạn cần kết nối ví MetaMask trước khi mua", "error");
      return;
    }
  
    if (!window.ethereum) {
      showToast("Không tìm thấy MetaMask", "error");
      return;
    }
  
    try {
      setIsBuying(true);
  
      const provider = window.ethereum;
      const web3 = new Web3(provider as any);
  
      const accounts: string[] = await provider.request({
        method: 'eth_requestAccounts',
      });
  
      const from = accounts[0];
  
      const tx = await web3.eth.sendTransaction({
        from,
        to: SELLER_ADDRESS,
        value: web3.utils.toWei(BOOK_PRICE_ETH, 'ether'),
      });
  
      await firebaseService.saveTransaction(user.id, {
        title,
        hash: tx.transactionHash,
        from,
        to: SELLER_ADDRESS,
        value: BOOK_PRICE_ETH,
        time: Date.now(),
      });
  
      showToast("Thanh toán thành công!", "success");
    } catch (err: any) {
      // --------------------------
      // FIX LỖI META-MASK SPAM CONSOLE
      // --------------------------
  
      if (err?.message?.includes("User denied")) {
        // không console error nữa!
        showToast("Bạn đã hủy giao dịch trong MetaMask", "error");
        return;
      }
  
      // các lỗi khác:
      showToast("Thanh toán thất bại", "error");
    } finally {
      setIsBuying(false);
    }
  };  

  const priceLabel = hoverPrice ? 'Mua ngay' : `${BOOK_PRICE_ETH} ETH`;

  if (horizontal) {
    return (
      <div className={`${className} flex items-start space-x-3 bg-white p-2 rounded-lg border border-gray-200`}>
        <img src={image} alt={title} className={`flex-shrink-0 ${imageClassName} object-cover rounded-md`} />
        <div className="flex-1 flex flex-col text-xs text-gray-600">
          <div className="flex items-start justify-between">
            <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
            <button
              type="button"
              onClick={handleBuy}
              disabled={isBuying}
              onMouseEnter={() => setHoverPrice(true)}
              onMouseLeave={() => setHoverPrice(false)}
              className="ml-2 text-[11px] font-semibold px-2 py-1 rounded-full border border-black hover:bg-black hover:text-white transition-colors disabled:opacity-60"
            >
              {isBuying ? 'Đang mua...' : priceLabel}
            </button>
          </div>

          {showChapter && <p className="mt-1 text-gray-500">Chương {chapters}</p>}

          <div className="flex flex-col space-y-1 mt-1">
            <p className="flex items-center text-xs text-gray-600">
              <BookOpenIcon className="w-4 h-4 mr-1" />
              {chapters}
            </p>
            <p className="flex items-center text-xs text-gray-600">
              <EyeIcon className="w-4 h-4 mr-1" />
              {views}
            </p>
            <p className="flex items-center text-xs text-gray-600">
              <HeartIcon className="w-4 h-4 mr-1" />
              {follows}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${className} bg-white rounded-lg shadow-md flex flex-col overflow-hidden shrink-0`}>
      <div className={`w-full bg-gray-200 ${imageClassName}`}>
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>

      <div className="flex flex-col flex-1 p-2">
        <div className="flex items-start justify-between">
          <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">{title}</h3>

          <button
            type="button"
            onClick={handleBuy}
            disabled={isBuying}
            onMouseEnter={() => setHoverPrice(true)}
            onMouseLeave={() => setHoverPrice(false)}
            className="ml-2 text-[11px] font-semibold px-2 py-1 rounded-full border border-black hover:bg-black hover:text-white transition-colors disabled:opacity-60"
          >
            {isBuying ? 'Đang mua...' : priceLabel}
          </button>
        </div>

        {showChapter && <p className="text-xs text-gray-500 mt-1">Chương {chapters}</p>}

        <div className="flex items-center justify-between text-gray-600 mt-auto">
          <div className="flex items-center space-x-1 text-xs">
            <BookOpenIcon className="w-4 h-4" />
            <span>{chapters}</span>
          </div>

          <div className="flex items-center space-x-1 text-xs">
            <EyeIcon className="w-4 h-4" />
            <span>{views}</span>
          </div>

          <div className="flex items-center space-x-1 text-xs">
            <HeartIcon className="w-4 h-4" />
            <span>{follows}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardBook;
