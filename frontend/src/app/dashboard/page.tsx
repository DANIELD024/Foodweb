"use client";
import { useEffect, useState } from 'react';
import { gql, useQuery, useMutation } from '@apollo/client';
import { useRouter } from 'next/navigation';

const GET_RESTAURANTS = gql`
  query GetRestaurants($country: String) {
    restaurants(country: $country) {
      id
      name
      country
      menuItems {
        id
        name
        price
      }
    }
  }
`;

const PLACE_ORDER = gql`
  mutation PlaceOrder($input: CreateOrderInput!) {
    placeOrder(input: $input) {
      id
      status
      total
    }
  }
`;

const GET_ORDERS = gql`
  query GetOrders {
    orders {
      id
      status
      total
      country
    }
  }
`;

const CANCEL_ORDER = gql`
  mutation CancelOrder($id: String!) {
    cancelOrder(id: $id) {
      id
      status
    }
  }
`;

const PAY_ORDER = gql`
  mutation PayOrder($id: String!) {
    payOrder(id: $id) {
      id
      status
    }
  }
`;

export default function Dashboard() {
    const [user, setUser] = useState<any>(null);
    const router = useRouter();
    const [placeOrder, { loading: ordering }] = useMutation(PLACE_ORDER);
    const [cancelOrder] = useMutation(CANCEL_ORDER);
    const [payOrder] = useMutation(PAY_ORDER);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (!storedUser) {
            router.push('/login');
        } else {
            setUser(JSON.parse(storedUser));
        }
    }, [router]);

    const { data: resData, loading: resLoading } = useQuery(GET_RESTAURANTS, {
        variables: { country: user?.country },
        skip: !user,
    });

    const { data: orderData, refetch: refetchOrders } = useQuery(GET_ORDERS, {
        skip: !user,
    });

    const handleOrder = async (resId: string, item: any) => {
        try {
            await placeOrder({
                variables: {
                    input: {
                        restaurantId: resId,
                        items: [{ menuItemId: item.id, quantity: 1 }]
                    }
                }
            });
            refetchOrders();
            alert('Order placed successfully!');
        } catch (err) {
            alert('Failed to place order');
        }
    };

    const handleStatusUpdate = async (id: string, action: 'cancel' | 'pay') => {
        try {
            if (action === 'cancel') await cancelOrder({ variables: { id } });
            else await payOrder({ variables: { id } });
            refetchOrders();
        } catch (err) {
            alert('Action failed');
        }
    };

    if (resLoading) return <div className="min-h-screen bg-black flex items-center justify-center"><p className="text-white">Loading...</p></div>;
    if (!user) return null;

    return (
        <div className="min-h-screen bg-black text-white p-8 font-sans">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16 pb-8 border-b border-white/10">
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight">Dashboard</h1>
                    <p className="text-gray-400 mt-2">
                        Logged in as <span className="text-purple-400 font-semibold">{user.email}</span>
                        • <span className="bg-purple-600/20 text-purple-300 px-2 py-0.5 rounded text-xs ml-2 uppercase tracking-widest font-bold">{user.role}</span>
                    </p>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    {user.role === 'ADMIN' && (
                        <button className="flex-1 md:flex-none px-6 py-2 bg-yellow-600/20 text-yellow-500 border border-yellow-600/30 rounded-xl hover:bg-yellow-600/30 transition-all font-semibold">
                            Manage Payments
                        </button>
                    )}
                    <button
                        onClick={() => { localStorage.clear(); router.push('/login'); }}
                        className="flex-1 md:flex-none px-6 py-2 bg-red-600/10 text-red-500 border border-red-600/20 rounded-xl hover:bg-red-600/20 transition-all font-semibold"
                    >
                        Logout
                    </button>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-12">
                    <section>
                        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <span className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-sm">🍴</span>
                            Restaurants in {user.country}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {resData?.restaurants.map((res: any) => (
                                <div key={res.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition-all group relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-600/5 blur-3xl -mr-16 -mt-16 group-hover:bg-purple-600/10 transition-all" />
                                    <h3 className="text-xl font-bold mb-4 uppercase tracking-wider">{res.name}</h3>
                                    <div className="space-y-4">
                                        {res.menuItems.map((item: any) => (
                                            <div key={item.id} className="flex justify-between items-center group/item">
                                                <span className="text-gray-400 group-hover/item:text-white transition-colors">{item.name}</span>
                                                <div className="flex items-center gap-4">
                                                    <span className="font-mono text-purple-400 font-bold">${item.price}</span>
                                                    <button
                                                        onClick={() => handleOrder(res.id, item)}
                                                        disabled={ordering}
                                                        className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-lg hover:bg-purple-600 transition-all text-lg font-bold"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                <aside className="space-y-12">
                    <section>
                        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <span className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-sm">📋</span>
                            {user.role === 'ADMIN' ? 'All Orders' : 'Your Orders'}
                        </h2>
                        <div className="space-y-4">
                            {orderData?.orders.map((order: any) => (
                                <div key={order.id} className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs text-gray-500 font-mono">#{order.id.slice(0, 8)}</span>
                                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-widest ${order.status === 'PAID' ? 'bg-green-600/20 text-green-400' :
                                            order.status === 'CANCELLED' ? 'bg-red-600/20 text-red-400' : 'bg-blue-600/20 text-blue-400'
                                            }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span className="text-xl font-bold">${order.total}</span>
                                        <div className="flex gap-2">
                                            {order.status === 'PENDING' && (user.role === 'ADMIN' || user.role === 'MANAGER') && (
                                                <>
                                                    <button
                                                        onClick={() => handleStatusUpdate(order.id, 'pay')}
                                                        className="px-3 py-1 bg-green-600/20 text-green-400 text-xs font-bold rounded-lg border border-green-600/30 hover:bg-green-600/40 transition-all"
                                                    >
                                                        Pay
                                                    </button>
                                                    <button
                                                        onClick={() => handleStatusUpdate(order.id, 'cancel')}
                                                        className="px-3 py-1 bg-red-600/20 text-red-400 text-xs font-bold rounded-lg border border-red-600/30 hover:bg-red-600/40 transition-all"
                                                    >
                                                        ✕
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </aside>
            </div>
        </div>
    );
}
