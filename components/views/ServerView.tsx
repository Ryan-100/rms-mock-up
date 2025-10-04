
import React from 'react';
import TableManager from '../server/TableManager';
import ReadyQueue from '../server/ReadyQueue';

const ServerView: React.FC = () => {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-800 border-b pb-2">Server Dashboard</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2">
                    <TableManager />
                </div>
                <div className="lg:col-span-1">
                    <ReadyQueue />
                </div>
            </div>
        </div>
    );
};

export default ServerView;
