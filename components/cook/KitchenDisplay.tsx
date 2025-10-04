
import React, { useMemo } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { OrderStatus, OrderItemStatus } from '../../types';
import Button from '../common/Button';

interface KitchenOrderItem {
    orderId: string;
    tableNumber: number;
    itemId: string;
    itemName: string;
    createdAt: number;
}

const KitchenDisplay: React.FC = () => {
    const { orders, updateOrderItemStatus } = useAppContext();

    const kitchenItems = useMemo<KitchenOrderItem[]>(() => {
        const items: KitchenOrderItem[] = [];
        orders
            .filter(o => o.status === OrderStatus.Active)
            .forEach(order => {
                order.items
                    .filter(item => item.status === OrderItemStatus.Ordered)
                    .forEach(item => {
                        items.push({
                            orderId: order.id,
                            tableNumber: order.tableNumber,
                            itemId: item.id,
                            itemName: item.name,
                            createdAt: order.createdAt
                        });
                    });
            });
        // Sort by oldest order first
        return items.sort((a, b) => a.createdAt - b.createdAt);
    }, [orders]);

    const handleMarkAsReady = (orderId: string, itemId: string) => {
        updateOrderItemStatus(orderId, itemId, OrderItemStatus.Ready);
    };

    const groupedByTable = kitchenItems.reduce((acc, item) => {
        (acc[item.tableNumber] = acc[item.tableNumber] || []).push(item);
        return acc;
    }, {} as Record<number, KitchenOrderItem[]>);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {Object.keys(groupedByTable).length > 0 ? (
                Object.entries(groupedByTable).map(([tableNumber, items]) => (
                    <div key={tableNumber} className="bg-white rounded-lg shadow-lg p-4 flex flex-col">
                        <div className="border-b pb-2 mb-2">
                            <h3 className="text-xl font-bold text-gray-800">Table {tableNumber}</h3>
                            <p className="text-xs text-gray-500">Ordered at: {new Date(items[0].createdAt).toLocaleTimeString()}</p>
                        </div>
                        <div className="space-y-3 flex-grow overflow-y-auto">
                            {items.map(item => (
                                <div key={item.itemId} className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded-r-md flex justify-between items-center">
                                    <span className="font-medium text-blue-900">{item.itemName}</span>
                                    <Button 
                                        onClick={() => handleMarkAsReady(item.orderId, item.itemId)} 
                                        variant="primary" 
                                        className="px-3 py-1 text-sm"
                                    >
                                        Ready
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>
                ))
            ) : (
                <div className="col-span-full text-center py-16 bg-white rounded-lg shadow-md">
                    <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="mt-2 text-sm font-medium text-gray-900">All caught up!</h3>
                    <p className="mt-1 text-sm text-gray-500">No pending orders in the kitchen.</p>
                </div>
            )}
        </div>
    );
};

export default KitchenDisplay;
