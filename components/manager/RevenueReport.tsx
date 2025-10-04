
import React, { useState, useMemo } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { Order, OrderStatus, OrderItemStatus } from '../../types';
import Card from '../common/Card';
import Button from '../common/Button';

const RevenueReport: React.FC = () => {
    const { orders } = useAppContext();
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const filteredOrders = useMemo(() => {
        if (!startDate || !endDate) return [];
        
        const start = new Date(startDate).setHours(0, 0, 0, 0);
        const end = new Date(endDate).setHours(23, 59, 59, 999);

        return orders.filter(order =>
            order.status === OrderStatus.Paid &&
            order.paidAt &&
            order.paidAt >= start &&
            order.paidAt <= end
        );
    }, [orders, startDate, endDate]);

    const calculateTotal = (order: Order) => {
        return order.items
            .filter(item => item.status !== OrderItemStatus.Cancelled)
            .reduce((sum, item) => sum + item.price, 0);
    };

    const totalRevenue = useMemo(() => {
        return filteredOrders.reduce((total, order) => total + calculateTotal(order), 0);
    }, [filteredOrders]);

    return (
        <Card>
            <h2 className="text-2xl font-semibold mb-4 text-gray-700">Revenue Report</h2>
            <div className="flex flex-col sm:flex-row gap-4 mb-6 p-4 bg-gray-50 rounded-lg items-end">
                <div className="flex-grow">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                    <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full p-2 border rounded-md"
                    />
                </div>
                <div className="flex-grow">
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                    <input
                        type="date"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full p-2 border rounded-md"
                    />
                </div>
            </div>
            {startDate && endDate && (
                <div>
                    <div className="p-4 bg-blue-100 border border-blue-200 rounded-lg text-center mb-4">
                        <p className="text-lg font-medium text-blue-800">Total Revenue</p>
                        <p className="text-4xl font-bold text-blue-900">${totalRevenue.toFixed(2)}</p>
                    </div>
                    <div className="space-y-3 max-h-80 overflow-y-auto">
                        {filteredOrders.length > 0 ? (
                           filteredOrders.map(order => (
                               <div key={order.id} className="p-3 bg-white border rounded-lg shadow-sm">
                                   <div className="flex justify-between items-center">
                                       <p className="font-medium">Table {order.tableNumber} (ID: {order.id.slice(-4)})</p>
                                       <p className="font-semibold text-green-600">${calculateTotal(order).toFixed(2)}</p>
                                   </div>
                                   <p className="text-sm text-gray-500">
                                       Paid on: {new Date(order.paidAt!).toLocaleString()}
                                   </p>
                               </div>
                           ))
                        ) : (
                            <p className="text-center text-gray-500 py-4">No paid orders in this date range.</p>
                        )}
                    </div>
                </div>
            )}
        </Card>
    );
};

export default RevenueReport;
