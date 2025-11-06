'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  status: 'PENDING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  totalAmount: number;
  orderDate: string;
  items: OrderItem[];
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
}

// Mock data - replace with actual API call
const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerId: 'cust-1',
    customerName: 'John Doe',
    customerEmail: 'john@example.com',
    status: 'DELIVERED',
    totalAmount: 750,
    orderDate: '2024-10-20',
    items: [
      {
        productId: '1',
        productName: 'Victorian Mahogany Chair',
        quantity: 1,
        price: 450,
      },
      {
        productId: '2',
        productName: 'Antique Porcelain Vase',
        quantity: 1,
        price: 280,
      },
    ],
    shippingAddress: {
      street: '123 Main St',
      city: 'New York',
      state: 'NY',
      country: 'USA',
      zipCode: '10001',
    },
  },
  {
    id: 'ORD-002',
    customerId: 'cust-2',
    customerName: 'Jane Smith',
    customerEmail: 'jane@example.com',
    status: 'SHIPPED',
    totalAmount: 320,
    orderDate: '2024-10-22',
    items: [
      {
        productId: '3',
        productName: 'Art Deco Wall Clock',
        quantity: 1,
        price: 320,
      },
    ],
    shippingAddress: {
      street: '456 Oak Ave',
      city: 'Los Angeles',
      state: 'CA',
      country: 'USA',
      zipCode: '90001',
    },
  },
  {
    id: 'ORD-003',
    customerId: 'cust-3',
    customerName: 'Robert Johnson',
    customerEmail: 'robert@example.com',
    status: 'PENDING',
    totalAmount: 450,
    orderDate: '2024-10-23',
    items: [
      {
        productId: '1',
        productName: 'Victorian Mahogany Chair',
        quantity: 1,
        price: 450,
      },
    ],
    shippingAddress: {
      street: '789 Pine Rd',
      city: 'Chicago',
      state: 'IL',
      country: 'USA',
      zipCode: '60601',
    },
  },
];

const statusColors = {
  PENDING: 'bg-yellow-100 text-yellow-700',
  SHIPPED: 'bg-blue-100 text-blue-700',
  DELIVERED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-red-100 text-red-700',
};

export function SellerOrders() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  const getStatusColor = (status: Order['status']) => statusColors[status];

  return (
    <div className="space-y-4">
      {/* Order Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Orders', value: orders.length },
          {
            label: 'Pending',
            value: orders.filter((o) => o.status === 'PENDING').length,
          },
          {
            label: 'Shipped',
            value: orders.filter((o) => o.status === 'SHIPPED').length,
          },
          {
            label: 'Delivered',
            value: orders.filter((o) => o.status === 'DELIVERED').length,
          },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-card border border-border rounded-lg p-6"
          >
            <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
            <p className="text-3xl font-bold text-foreground">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map((order, index) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Collapsible className="bg-card border border-border rounded-lg overflow-hidden">
              <CollapsibleTrigger className="w-full px-6 py-4 hover:bg-muted/50 transition-colors flex items-center justify-between">
                <div className="flex items-center justify-between flex-1">
                  <div>
                    <p className="font-semibold text-foreground">{order.id}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.customerName}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        order.status
                      )}`}
                    >
                      {order.status}
                    </span>
                    <p className="font-bold text-foreground">
                      ${order.totalAmount}
                    </p>
                  </div>
                </div>
                <ChevronDown className="w-5 h-5 text-muted-foreground ml-4" />
              </CollapsibleTrigger>

              <CollapsibleContent className="border-t border-border bg-muted/30 px-6 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Order Items */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-4">
                      Order Items
                    </h4>
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div
                          key={item.productId}
                          className="flex justify-between items-start"
                        >
                          <div>
                            <p className="font-medium text-foreground">
                              {item.productName}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Qty: {item.quantity}
                            </p>
                          </div>
                          <p className="font-semibold text-foreground">
                            ${item.price}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div>
                    <h4 className="font-semibold text-foreground mb-4">
                      Shipping Address
                    </h4>
                    <div className="text-sm text-muted-foreground space-y-1">
                      <p>{order.shippingAddress.street}</p>
                      <p>
                        {order.shippingAddress.city},{' '}
                        {order.shippingAddress.state}{' '}
                        {order.shippingAddress.zipCode}
                      </p>
                      <p>{order.shippingAddress.country}</p>
                      <p className="mt-3 text-foreground">
                        {order.customerEmail}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Date */}
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    Order Date:{' '}
                    <span className="text-foreground font-medium">
                      {order.orderDate}
                    </span>
                  </p>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
