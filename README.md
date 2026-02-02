# FoodWeb - Role-Based Food Ordering App

## Overview
This is a full-stack food ordering application demonstrating RBAC and Re-BAC.

## Prerequisites
- Node.js (LTS)
- npm

## Setup Instructions

### Backend
```bash
cd backend
npm install
npx prisma migrate dev
npx prisma db seed # Seeds mock data
npm run start:dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Features Table
| Feature | Admin | Manager | Member |
| :--- | :---: | :---: | :---: |
| View restaurants | ✅ | ✅ | ✅ |
| Create order | ✅ | ✅ | ✅ |
| Checkout & pay | ✅ | ✅ | ❌ |
| Cancel order | ✅ | ✅ | ❌ |
| Manage Payments | ✅ | ❌ | ❌ |
