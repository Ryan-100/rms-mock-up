
export enum Role {
    Manager = 'Manager',
    Server = 'Server',
    Cook = 'Cook',
}

export interface MenuItem {
    id: string;
    name: string;
    price: number;
}

export enum OrderItemStatus {
    Ordered = 'Ordered',
    Ready = 'Ready',
    Served = 'Served',
    Cancelled = 'Cancelled',
}

export interface OrderItem {
    id: string;
    menuItemId: string;
    name: string;
    price: number;
    status: OrderItemStatus;
}

export enum OrderStatus {
    Active = 'Active',
    Paid = 'Paid',
}

export interface Order {
    id: string;
    tableNumber: number;
    items: OrderItem[];
    status: OrderStatus;
    createdAt: number; // timestamp
    paidAt?: number; // timestamp
}
