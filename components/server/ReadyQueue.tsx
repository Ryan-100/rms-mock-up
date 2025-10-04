
import React, { useMemo } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { OrderStatus, OrderItemStatus } from '../../types';
import Card from '../common/Card';
import Button from '../common/Button';

interface ReadyItem {
    orderId: string;
    tableNumber: number;
    itemId: string;
    itemName: string;
}

const ReadyQueue: React.FC = () => {
    const { orders, updateOrderItemStatus } = useAppContext();

    const readyItems = useMemo<ReadyItem[]>(() => {
        const items: ReadyItem[] = [];
        orders
            .filter(o => o.status === OrderStatus.Active)
            .forEach(order => {
                order.items
                    .filter(item => item.status === OrderItemStatus.Ready)
                    .forEach(item => {
                        items.push({
                            orderId: order.id,
                            tableNumber: order.tableNumber,
                            itemId: item.id,
                            itemName: item.name,
                        });
                    });
            });
        return items;
    }, [orders]);

    const handleServeItem = (orderId: string, itemId: string) => {
        updateOrderItemStatus(orderId, itemId, OrderItemStatus.Served);
    };

    return (
        <Card>
            <h2 className="text-2xl font-semibold mb-4 text-gray-700">Ready for Pickup</h2>
            <div className="space-y-3 max-h-[70vh] overflow-y-auto">
                {readyItems.length > 0 ? (
                    readyItems.map(item => (
                        <div key={item.itemId} className="p-4 bg-yellow-100 border-l-4 border-yellow-500 rounded-r-lg flex justify-between items-center">
                            <div>
                                <p className="font-bold text-yellow-800">{item.itemName}</p>
                                <p className="text-sm text-yellow-700">For Table {item.tableNumber}</p>
                            </div>
                            <Button onClick={() => handleServeItem(item.orderId, item.itemId)} variant="success" className="px-3 py-1 text-sm">
                                Serve
                            </Button>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500 py-4">No items are ready.</p>
                )}
            </div>
        </Card>
    );
};

export default ReadyQueue;
