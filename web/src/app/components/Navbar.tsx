// File: src/app/components/Navbar.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { MagnifyingGlassIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import DropItemAccount from './DropItemAccount';
import TransactionModal from './TransactionModal';
import { firebaseService } from '../services/firebase';
import Web3 from 'web3';

const HARDHAT_CHAIN = {
  chainId: "0x7A69", // 31337
  chainName: "Hardhat Local",
  rpcUrls: ["http://127.0.0.1:8545"],
  nativeCurrency: { name: "ETH", symbol: "ETH", decimals: 18 },
};

const Navbar: React.FC = () => {
  const menuItems = ['Trang chủ', 'Thể loại', 'Lịch sử', 'Theo dõi', 'Xếp hạng', 'Thảo luận'];

  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [walletAccount, setWalletAccount] = useState<string | null>(null);
  const [balance, setBalance] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState<{ id: string; username: string } | null>(null);

  const [openModal, setOpenModal] = useState(false);
  const [transactions, setTransactions] = useState<any[]>([]);

  // -------------------------
  // LOAD USER + WALLET
  // -------------------------
  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) {
      const data = JSON.parse(stored);
      setUserInfo({ id: data.id, username: data.username });
      setIsLoggedIn(true);
    }

    const savedWallet = localStorage.getItem('walletAccount');
    if (savedWallet) {
      setWalletAccount(savedWallet);
      getBalance(savedWallet);
    }
  }, []);

  // -------------------------
  // LOAD TRANSACTIONS
  // -------------------------
  const loadTransactions = async () => {
    if (!userInfo) return;

    const data = await firebaseService.getTransactionsByUser(userInfo.id);
    const arr = Object.values(data);
    setTransactions(arr);
    setOpenModal(true);
  };

  // -------------------------
  // LOGOUT
  // -------------------------
  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('walletAccount');
    setIsLoggedIn(false);
    setUserInfo(null);
    setWalletAccount(null);
    setBalance(null);
  };

  // -------------------------
  // RESPONSIVE
  // -------------------------
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 960) {
        setIsMobile(false);
        setMenuOpen(false);
      } else {
        setIsMobile(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // -------------------------
  // GET BALANCE
  // -------------------------
  const getBalance = async (address: string) => {
    try {
      const web3 = new Web3(window.ethereum);
      const wei = await web3.eth.getBalance(address);
      const eth = web3.utils.fromWei(wei, 'ether');
      setBalance(parseFloat(eth).toFixed(4));
    } catch (error) {
      console.error("Balance error:", error);
    }
  };

  // -------------------------
  // CONNECT METAMASK + FORCE HARDHAT NETWORK
  // -------------------------
  const connectMetaMask = async () => {
    if (!window.ethereum) {
      alert("Vui lòng cài MetaMask.");
      return;
    }

    try {
      setIsConnecting(true);

      // Force switch to Hardhat chain
      try {
        await window.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: HARDHAT_CHAIN.chainId }],
        });
      } catch (switchError: any) {

        // nếu chain chưa được add thì add luôn
        if (switchError.code === 4902) {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [HARDHAT_CHAIN],
          });
        }
      }

      const accounts: string[] = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const acc = accounts[0];
      setWalletAccount(acc);
      localStorage.setItem('walletAccount', acc);

      await getBalance(acc);
    } catch (error) {
      console.error(error);
      alert("Kết nối MetaMask thất bại.");
    } finally {
      setIsConnecting(false);
    }
  };

  const shortAccount =
    walletAccount && walletAccount.length > 10
      ? `${walletAccount.slice(0, 6)}...${walletAccount.slice(-4)}`
      : walletAccount;

  // -------------------------
  // UI
  // -------------------------
  return (
    <>
      <nav className="w-full bg-white shadow-md px-6 py-3 flex items-center justify-between relative">
        <div className="text-2xl font-bold text-black z-20">Novaria</div>

        <div className={`${isMobile ? "hidden" : "flex"} space-x-6 text-black font-medium`}>
          {menuItems.map((item) => (
            <div key={item} className="hover:text-gray-700 cursor-pointer">
              {item}
            </div>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          {!isMobile && (
            <div className="relative">
              <input
                type="text"
                placeholder="Tìm kiếm..."
                className="pl-3 pr-10 py-1 rounded-full border border-gray-300 focus:outline-none focus:border-black"
              />
              <MagnifyingGlassIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>
          )}

          {isLoggedIn && (
            <button
              type="button"
              onClick={connectMetaMask}
              disabled={isConnecting}
              className="px-3 py-1 rounded-full border border-black text-sm bg-white hover:bg-black hover:text-white transition disabled:opacity-60"
            >
              {walletAccount
                ? `${shortAccount} | ${balance} ETH`
                : isConnecting
                ? "Đang kết nối..."
                : "Kết nối Metamask"}
            </button>
          )}

          <DropItemAccount
            isLoggedIn={isLoggedIn}
            username={userInfo?.username || ""}
            onLogout={handleLogout}
            onOpenTransactions={loadTransactions}
          />

          {isMobile && (
            <div
              className="absolute left-1/2 -translate-x-1/2 z-20 cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? (
                <XMarkIcon className="w-6 h-6 text-black" />
              ) : (
                <Bars3Icon className="w-6 h-6 text-black" />
              )}
            </div>
          )}
        </div>

        {isMobile && menuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-start px-6 py-4 z-10">
            {menuItems.map((item) => (
              <div
                key={item}
                className="w-full py-2 text-black font-medium border-b border-gray-200 cursor-pointer"
              >
                {item}
              </div>
            ))}

            <div className="w-full py-2 mt-2 relative">
              <input
                type="text"
                placeholder="Tìm kiếm..."
                className="w-full pl-3 pr-10 py-1 rounded-full border border-gray-300 focus:outline-none focus:border-black"
              />
              <MagnifyingGlassIcon className="w-5 h-5 absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
            </div>
          </div>
        )}
      </nav>

      <TransactionModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        transactions={transactions}
      />
    </>
  );
};

export default Navbar;
