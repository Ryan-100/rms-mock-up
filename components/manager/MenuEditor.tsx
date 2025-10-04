
import React, { useState } from 'react';
import { useAppContext } from '../../contexts/AppContext';
import { MenuItem } from '../../types';
import Card from '../common/Card';
import Button from '../common/Button';

const MenuEditor: React.FC = () => {
    const { menu, addMenuItem, updateMenuItem, deleteMenuItem } = useAppContext();
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name && price) {
            const priceValue = parseFloat(price);
            if (editingItem) {
                updateMenuItem({ ...editingItem, name, price: priceValue });
                setEditingItem(null);
            } else {
                addMenuItem({ name, price: priceValue });
            }
            setName('');
            setPrice('');
        }
    };

    const handleEdit = (item: MenuItem) => {
        setEditingItem(item);
        setName(item.name);
        setPrice(item.price.toString());
    };

    const handleCancelEdit = () => {
        setEditingItem(null);
        setName('');
        setPrice('');
    }

    return (
        <Card>
            <h2 className="text-2xl font-semibold mb-4 text-gray-700">Menu Editor</h2>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <input
                    type="text"
                    placeholder="Dish Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="flex-grow p-2 border rounded-md"
                    required
                />
                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full sm:w-28 p-2 border rounded-md"
                    required
                    step="0.01"
                />
                <div className="flex gap-2">
                    <Button type="submit" variant="primary" className="flex-grow">{editingItem ? 'Update' : 'Add'}</Button>
                    {editingItem && <Button type="button" variant="secondary" onClick={handleCancelEdit} className="flex-grow">Cancel</Button>}
                </div>
            </form>
            <div className="space-y-3 max-h-96 overflow-y-auto">
                {menu.map(item => (
                    <div key={item.id} className="flex justify-between items-center p-3 bg-white border rounded-lg shadow-sm">
                        <div>
                            <p className="font-medium text-gray-800">{item.name}</p>
                            <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button onClick={() => handleEdit(item)} variant="secondary" className="px-3 py-1 text-sm">Edit</Button>
                            <Button onClick={() => deleteMenuItem(item.id)} variant="danger" className="px-3 py-1 text-sm">Delete</Button>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default MenuEditor;
