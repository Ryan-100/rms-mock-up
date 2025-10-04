
import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { MenuItem, Order, OrderItem, OrderItemStatus, OrderStatus } from '../types';
import useLocalStorage from '../hooks/useLocalStorage';

interface AppContextType {
    menu: MenuItem[];
    orders: Order[];
    addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
    updateMenuItem: (item: MenuItem) => void;
    deleteMenuItem: (itemId: string) => void;
    placeOrder: (tableNumber: number, items: OrderItem[]) => void;
    cancelOrderItem: (orderId: string, orderItemId: string) => void;
    updateOrderItemStatus: (orderId: string, orderItemId: string, status: OrderItemStatus) => void;
    deliverBill: (orderId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialMenu: MenuItem[] = [
    { id: '1', name: 'Margherita Pizza', price: 12.99 },
    { id: '2', name: 'Caesar Salad', price: 8.50 },
    { id: '3', name: 'Spaghetti Carbonara', price: 15.00 },
    { id: '4', name: 'Bruschetta', price: 6.75 },
    { id: '5', name: 'Tiramisu', price: 7.00 },
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [menu, setMenu] = useLocalStorage<MenuItem[]>('restaurant-menu', initialMenu);
    const [orders, setOrders] = useLocalStorage<Order[]>('restaurant-orders', []);

    const addMenuItem = useCallback((item: Omit<MenuItem, 'id'>) => {
        setMenu(prev => [...prev, { ...item, id: Date.now().toString() }]);
    }, [setMenu]);

    const updateMenuItem = useCallback((updatedItem: MenuItem) => {
        setMenu(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
    }, [setMenu]);
    
    const deleteMenuItem = useCallback((itemId: string) => {
        setMenu(prev => prev.filter(item => item.id !== itemId));
    }, [setMenu]);

    const placeOrder = useCallback((tableNumber: number, items: OrderItem[]) => {
        setOrders(prev => {
            const existingOrderIndex = prev.findIndex(o => o.tableNumber === tableNumber && o.status === OrderStatus.Active);
            if (existingOrderIndex > -1) {
                const updatedOrders = [...prev];
                const existingOrder = updatedOrders[existingOrderIndex];
                updatedOrders[existingOrderIndex] = { ...existingOrder, items: [...existingOrder.items, ...items] };
                return updatedOrders;
            } else {
                const newOrder: Order = {
                    id: `T${tableNumber}-${Date.now()}`,
                    tableNumber,
                    items,
                    status: OrderStatus.Active,
                    createdAt: Date.now(),
                };
                return [...prev, newOrder];
            }
        });
    }, [setOrders]);

    const updateOrderItemStatus = useCallback((orderId: string, orderItemId: string, status: OrderItemStatus) => {
        setOrders(prev => prev.map(order => {
            if (order.id === orderId) {
                return {
                    ...order,
                    items: order.items.map(item => 
                        item.id === orderItemId ? { ...item, status } : item
                    ),
                };
            }
            return order;
        }));
    }, [setOrders]);

    const cancelOrderItem = useCallback((orderId: string, orderItemId: string) => {
        updateOrderItemStatus(orderId, orderItemId, OrderItemStatus.Cancelled);
    }, [updateOrderItemStatus]);

    const deliverBill = useCallback((orderId: string) => {
        setOrders(prev => prev.map(order => {
            if (order.id === orderId) {
                return { ...order, status: OrderStatus.Paid, paidAt: Date.now() };
            }
            return order;
        }));
    }, [setOrders]);

    const contextValue: AppContextType = {
        menu,
        orders,
        addMenuItem,
        updateMenuItem,
        deleteMenuItem,
        placeOrder,
        cancelOrderItem,
        updateOrderItemStatus,
        deliverBill,
    };

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = (): AppContextType => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
