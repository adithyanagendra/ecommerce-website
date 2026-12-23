import { useMemo } from 'react';
import { STORAGE_KEYS } from '../constants';
import { useLocalStorageList } from '../hooks/useLocalStorage';
import { OrdersContext } from './OrdersContext';

export default function OrdersProvider({ children }) {
  const [orders, setOrders] = useLocalStorageList(STORAGE_KEYS.orders);

  const value = useMemo(
    () => ({
      orders,
      addOrder: (order) => setOrders((current) => [order, ...current]),
      getOrder: (id) => orders.find((order) => order.id === id),
    }),
    [orders, setOrders],
  );

  return <OrdersContext value={value}>{children}</OrdersContext>;
}
