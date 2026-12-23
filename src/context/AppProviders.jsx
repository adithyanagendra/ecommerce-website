import CartProvider from './CartProvider';
import CatalogProvider from './CatalogProvider';
import OrdersProvider from './OrdersProvider';
import ToastProvider from './ToastProvider';
import WishlistProvider from './WishlistProvider';

export default function AppProviders({ children }) {
  return (
    <ToastProvider>
      <CatalogProvider>
        <OrdersProvider>
          <WishlistProvider>
            <CartProvider>{children}</CartProvider>
          </WishlistProvider>
        </OrdersProvider>
      </CatalogProvider>
    </ToastProvider>
  );
}
