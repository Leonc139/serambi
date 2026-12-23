import AdminRoute from "@/components/AdminRoute"
import GuestRoute from "@/components/GuestRoute"
import Layout from "@/components/Layout"
import ProtectedRoute from "@/components/ProtectedRoute"
import LoginPage from "@/pages/Auth/LoginPage"
import RegisterPage from "@/pages/Auth/RegisterPage"
import NotFoundPage from "@/pages/NotFoundPage"
import { lazy } from "react"
import { Route, Routes } from "react-router"

// dimuat saat dibutuhkan, bukan di awal
const ChangePasswordPage = lazy(() => import("@/pages/Account/ChangePasswordPage"))
const HomePage = lazy(() => import("@/pages/Home/HomePage"))
const ProductDetailPage = lazy(() => import("@/pages/Product/ProductDetailPage"))
const CartPage = lazy(() => import("@/pages/Cart/CartPage"))
const CheckoutPage = lazy(() => import("@/pages/Checkout/CheckoutPage"))
const OrderListPage = lazy(() => import("@/pages/Order/OrderListPage"))
const OrderDetailPage = lazy(() => import("@/pages/Order/OrderDetailPage"))

{/* ADMIN */ }
const AdminProductsPage = lazy(() => import("@/pages/Admin/AdminProductsPage"))
const AdminProductFormPage = lazy(() => import("@/pages/Admin/AdminProductFormPage"))


function App() {
  return (
    <Routes>
      {/* bebas dibuka */}
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/products/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />

        {/* nanti harus login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/account/password" element={<ChangePasswordPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrderListPage />} />
          <Route path="/orders/:id" element={<OrderDetailPage />} />
        </Route>

        <Route element={<AdminRoute />}>
          <Route path="/admin/products" element={<AdminProductsPage />} />
          <Route path="/admin/products/new" element={<AdminProductFormPage />} />
          <Route path="/admin/products/:id/edit" element={<AdminProductFormPage />} />
        </Route>

        {/* alamat tidak dikenal */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
