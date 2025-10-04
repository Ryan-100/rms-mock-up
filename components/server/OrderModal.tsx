
import React, { useState, useEffect, useMemo } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { MenuItem, OrderItem, OrderItemStatus, OrderStatus } from '../../types';
import Modal from '../common/Modal';
import Button from '../common/Button';

interface OrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    tableNumber: number;
}

const OrderModal: React.FC<OrderModalProps> = ({ isOpen, onClose, tableNumber }) => {
    const { menu, orders, placeOrder, cancelOrderItem } = useAppContext();
    const [currentOrderItems, setCurrentOrderItems] = useState<OrderItem[]>([]);

    const activeOrder = useMemo(() => 
        orders.find(o => o.tableNumber === tableNumber && o.status === OrderStatus.Active),
    [orders, tableNumber]);

    useEffect(() => {
        if (isOpen) {
            setCurrentOrderItems([]);
        }
    }, [isOpen]);
    
    const handleAddItem = (menuItem: MenuItem) => {
        const newOrderItem: OrderItem = {
            id: `item-${Date.now()}-${Math.random()}`,
            menuItemId: menuItem.id,
            name: menuItem.name,
            price: menuItem.price,
            status: OrderItemStatus.Ordered,
        };
        setCurrentOrderItems(prev => [...prev, newOrderItem]);
    };

    const handleRemoveNewItem = (itemId: string) => {
        setCurrentOrderItems(prev => prev.filter(item => item.id !== itemId));
    }
    
    const handleCancelExistingItem = (orderItemId: string) => {
        if(activeOrder){
            cancelOrderItem(activeOrder.id, orderItemId);
        }
    }

    const handlePlaceOrder = () => {
        if (currentOrderItems.length > 0) {
            placeOrder(tableNumber, currentOrderItems);
        }
        onClose();
    };
    
    const calculateTotal = (items: OrderItem[]) => {
        return items.filter(i => i.status !== OrderItemStatus.Cancelled).reduce((sum, item) => sum + item.price, 0);
    }
    
    const allItems = [...(activeOrder?.items || []), ...currentOrderItems];
    const billTotal = calculateTotal(allItems);

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={`Order for Table ${tableNumber}`}
            footer={
                <div className="flex justify-between items-center">
                    <span className="text-xl font-semibold">Total: ${billTotal.toFixed(2)}</span>
                    <Button onClick={handlePlaceOrder} variant="primary" disabled={currentOrderItems.length === 0}>
                        {activeOrder ? 'Update Order' : 'Place Order'}
                    </Button>
                </div>
            }
        >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-700">Menu</h3>
                    <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                        {menu.map(item => (
                            <button key={item.id} onClick={() => handleAddItem(item)} className="w-full text-left p-3 bg-white border rounded-lg flex justify-between items-center hover:bg-gray-100 transition-colors">
                                <div>
                                    <p className="font-medium">{item.name}</p>
                                    <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                                </div>
                                <span className="text-blue-500 font-bold text-lg">+</span>
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-700">Current Order</h3>
                    <div className="space-y-2 max-h-96 overflow-y-auto pr-2 bg-gray-50 p-3 rounded-lg">
                        {activeOrder?.items.map(item => (
                             <div key={item.id} className={`p-2 border-l-4 rounded-r-md ${item.status === OrderItemStatus.Cancelled ? 'bg-red-100 border-red-500' : 'bg-white border-gray-300'}`}>
                                <div className="flex justify-between items-center">
                                    <span>{item.name}</span>
                                    <span>${item.price.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between items-center mt-1">
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                                        {
                                            [OrderItemStatus.Ordered]: 'bg-blue-200 text-blue-800',
                                            [OrderItemStatus.Ready]: 'bg-yellow-200 text-yellow-800',
                                            [OrderItemStatus.Served]: 'bg-green-200 text-green-800',
                                            [OrderItemStatus.Cancelled]: 'bg-red-200 text-red-800',
                                        }[item.status]
                                    }`}>{item.status}</span>
                                    {item.status === OrderItemStatus.Ordered && (
                                        <Button onClick={() => handleCancelExistingItem(item.id)} variant="danger" className="px-2 py-0.5 text-xs">Cancel</Button>
                                    )}
                                </div>
                            </div>
                        ))}
                        {currentOrderItems.map(item => (
                             <div key={item.id} className="p-2 border-l-4 border-blue-500 bg-blue-50 rounded-r-md">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="font-medium">{item.name}</p>
                                        <p className="text-sm text-gray-600">${item.price.toFixed(2)}</p>
                                    </div>
                                    <Button onClick={() => handleRemoveNewItem(item.id)} variant="danger" className="px-2 py-1 text-xs">Remove</Button>
                                </div>
                             </div>
                        ))}
                         {allItems.length === 0 && <p className="text-center text-gray-500 py-4">No items in order.</p>}
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default OrderModal;
