
import React from 'react';

export const COLORS = {
  primary: '#8B31B1', // Ximfy Purple (Updated from image)
  secondary: '#F59E0B', // Amber for warnings/highlights
  light: '#f5f3ff', // Light violet background (Violet 50)
  dark: '#4c1d95', // Deep violet (Violet 900)
  accent: '#a78bfa', // Soft violet (Violet 400)
  brandPurple: '#8B31B1', // Exact brand purple
  text: '#212121',
  background: '#F5F5F5',
  // Fix: Added missing leafGreen property to match brand colors and resolve errors in Profile/Manager pages.
  leafGreen: '#22c55e',
};

export const MOCK_INVENTORY = [
  { id: 'SKU-001', name: 'Fresh Organic Milk', category: 'Dairy', stock: 142, status: 'IN_STOCK' },
  { id: 'SKU-002', name: 'Whole Wheat Bread', category: 'Bakery', stock: 12, status: 'LOW_STOCK' },
  { id: 'SKU-003', name: 'Brown Eggs (12pk)', category: 'Dairy', stock: 85, status: 'IN_STOCK' },
  { id: 'SKU-004', name: 'Himalayan Pink Salt', category: 'Pantry', stock: 0, status: 'OUT_OF_STOCK' },
  { id: 'SKU-005', name: 'Alphonso Mangoes', category: 'Fruits', stock: 45, status: 'IN_STOCK' },
  { id: 'SKU-006', name: 'Cold Pressed Coconut Oil', category: 'Pantry', stock: 28, status: 'IN_STOCK' },
];

export const MOCK_DELIVERIES = [
  { id: 'DEL-101', customerName: 'Amit Sharma', address: 'B-42, Greenfield Society, Pune', status: 'ASSIGNED', assignedAt: '2025-12-19T10:00:00Z', earnings: 45 },
  { id: 'DEL-102', customerName: 'Suresh Patil', address: 'Plot 15, Viman Nagar, Pune', status: 'TRANSIT', assignedAt: '2025-12-19T10:30:00Z', earnings: 60 },
  { id: 'DEL-103', customerName: 'Rohan Deshmukh', address: 'Sector 5, Hinjewadi, Pune', status: 'DELIVERED', assignedAt: '2025-12-19T09:15:00Z', earnings: 55 },
  { id: 'DEL-104', customerName: 'Meera Rao', address: '12-C, Deccan Gymkhana, Pune', status: 'DELIVERED', assignedAt: '2025-12-18T16:00:00Z', earnings: 50 },
];

export const MOCK_EARNINGS = {
  daily: 160,
  weekly: 1250,
  monthly: 5200,
  walletBalance: 840,
  history: [
    { date: 'Mon', amount: 180 },
    { date: 'Tue', amount: 220 },
    { date: 'Wed', amount: 190 },
    { date: 'Thu', amount: 250 },
    { date: 'Fri', amount: 310 },
    { date: 'Sat', amount: 400 },
    { date: 'Sun', amount: 150 },
  ],
  transactions: [
    { id: 'TXN-7721', date: 'Dec 19, 2025', type: 'Credit', desc: 'Shift Bonus', amount: 150, status: 'Success' },
    { id: 'TXN-7720', date: 'Dec 18, 2025', type: 'Payout', desc: 'Wallet Withdrawal', amount: -500, status: 'Success' },
    { id: 'TXN-7719', date: 'Dec 18, 2025', type: 'Credit', desc: 'Delivery Earnings', amount: 450, status: 'Success' },
  ]
};
