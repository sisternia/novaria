// web\src\app\services\firebase.ts
'use client';

import { initializeApp } from "firebase/app";
import {
  getDatabase,
  ref,
  set,
  push,
  get,
  update,
  query,
  orderByChild,
  equalTo
} from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDG6JagB5DCAC7GzIhuDHwPz4ODnRqfjwY",
  authDomain: "vunda-62aff.firebaseapp.com",
  databaseURL: "https://vunda-62aff-default-rtdb.firebaseio.com",
  projectId: "vunda-62aff",
  storageBucket: "vunda-62aff.firebasestorage.app",
  messagingSenderId: "918442829483",
  appId: "1:918442829483:web:df8e936f02eebcde72b9ee",
  measurementId: "G-83G8JQK3YL"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export const firebaseService = {
  createUser: async (userData: any) => {
    const usersRef = ref(db, "users");
    const newUserRef = push(usersRef);
    await set(newUserRef, userData);
    return newUserRef.key;
  },

  getUserByUsername: async (username: string) => {
    const usersRef = ref(db, "users");
    const q = query(usersRef, orderByChild("username"), equalTo(username));
    const snap = await get(q);
    if (!snap.exists()) return null;

    const data = snap.val();
    const userId = Object.keys(data)[0];
    return { id: userId, ...data[userId] };
  },

  saveVerifyCode: async (userId: string, otp: string) => {
    await set(ref(db, `verifyCodes/${userId}`), {
      code: otp,
      createdAt: Date.now()
    });
  },

  getVerifyCode: async (userId: string) => {
    const snap = await get(ref(db, `verifyCodes/${userId}`));
    return snap.exists() ? snap.val() : null;
  },

  setUserVerified: async (userId: string) => {
    await update(ref(db, `users/${userId}`), { status: 1 });
  },

  saveTransaction: async (userId: string, data: any) => {
    const transRef = ref(db, `transactions/${userId}`);
    const newRef = push(transRef);
    await set(newRef, data);
  },

  getTransactionsByUser: async (userId: string) => {
    const snap = await get(ref(db, `transactions/${userId}`));
    return snap.exists() ? snap.val() : {};
  }
};
