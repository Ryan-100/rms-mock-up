
import React, { useState } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { Order, OrderStatus, OrderItem, OrderItemStatus } from '../../types';
import Card from '../common/Card';
import Button from '../common/Button';
import OrderModal from './OrderModal';

const TOTAL_TABLES = 12;

const TableManager: React.FC = () => {
    const { orders, deliverBill } = useAppContext();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTable, setSelectedTable] = useState<number | null>(null);

    const activeOrders = orders.filter(o => o.status === OrderStatus.Active);

    const handleTableClick = (tableNumber: number) => {
        setSelectedTable(tableNumber);
        setIsModalOpen(true);
    };

    const getTableOrder = (tableNumber: number): Order | undefined => {
        return activeOrders.find(o => o.tableNumber === tableNumber);
    };

    const canDeliverBill = (order: Order) => {
        return order.items.every(item => item.status === OrderItemStatus.Served || item.status === OrderItemStatus.Cancelled);
    };
    
    const calculateTotal = (order: Order) => {
        return order.items
            .filter(item => item.status !== OrderItemStatus.Cancelled)
            .reduce((sum, item) => sum + item.price, 0);
    };

    return (
        <Card>
            <h2 className="text-2xl font-semibold mb-4 text-gray-700">Tables</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {Array.from({ length: TOTAL_TABLES }, (_, i) => i + 1).map(tableNum => {
                    const order = getTableOrder(tableNum);
                    const isOccupied = !!order;
                    return (
                        <button
                            key={tableNum}
                            onClick={() => handleTableClick(tableNum)}
                            className={`p-4 rounded-lg shadow-md transition-transform transform hover:scale-105 h-28 flex flex-col justify-center items-center ${isOccupied ? 'bg-yellow-400 text-yellow-900' : 'bg-green-400 text-green-900'}`}
                        >
                            <span className="text-2xl font-bold">Table {tableNum}</span>
                            <span className="text-xs font-medium">{isOccupied ? 'Occupied' : 'Available'}</span>
                        </button>
                    );
                })}
            </div>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4 text-gray-700">Active Bills</h2>
            <div className="space-y-4">
                {activeOrders.length > 0 ? activeOrders.map(order => (
                    <div key={order.id} className="p-4 bg-gray-50 border rounded-lg">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-bold">Table {order.tableNumber}</h3>
                            <span className="font-semibold text-xl">${calculateTotal(order).toFixed(2)}</span>
                        </div>
                        <div className="text-sm text-gray-600 mt-2">
                            {order.items.filter(i => i.status !== OrderItemStatus.Cancelled).length} items
                        </div>
                        <div className="mt-4 flex gap-2">
                             <Button variant="primary" onClick={() => handleTableClick(order.tableNumber)}>View/Edit Order</Button>
                             <Button variant="success" onClick={() => deliverBill(order.id)} disabled={!canDeliverBill(order)}>
                                Deliver Bill
                            </Button>
                        </div>
                         {!canDeliverBill(order) && <p className="text-xs text-gray-500 mt-2">All items must be 'Served' to deliver the bill.</p>}
                    </div>
                )) : (
                    <p className="text-center text-gray-500 py-4">No active bills.</p>
                )}
            </div>

            {selectedTable !== null && (
                <OrderModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    tableNumber={selectedTable}
                />
            )}
        </Card>
    );
};

export default TableManager;
