
import React from 'react';
import MenuEditor from '../manager/MenuEditor';
import RevenueReport from '../manager/RevenueReport';

const ManagerView: React.FC = () => {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-800 border-b pb-2">Manager Dashboard</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <MenuEditor />
                <RevenueReport />
            </div>
        </div>
    );
};

export default ManagerView;
