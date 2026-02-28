import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from './contexts/authContext.jsx'
import { ShopProvider } from './contexts/shopContext.jsx'
import { CartProvider } from './contexts/cartContext.jsx'
import { UserProvider } from './contexts/userContext.jsx'
import { OrderProvider } from './contexts/orderContext.jsx'
import "./main.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
          <UserProvider>
            <CartProvider>
              <OrderProvider>
                <ShopProvider>
                  <App />
                </ShopProvider>
              </OrderProvider>
            </CartProvider>
          </UserProvider>
        </AuthProvider>
      </BrowserRouter>
  </StrictMode>,
)
