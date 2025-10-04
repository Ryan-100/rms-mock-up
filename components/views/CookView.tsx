
import React from 'react';
import KitchenDisplay from '../cook/KitchenDisplay';

const CookView: React.FC = () => {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-800 border-b pb-2">Kitchen Display</h1>
            <KitchenDisplay />
        </div>
    );
};

export default CookView;
