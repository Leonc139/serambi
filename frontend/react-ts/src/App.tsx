import GuestRoute from "@/components/GuestRoute"
import Layout from "@/components/Layout"
import ProtectedRoute from "@/components/ProtectedRoute"
import LoginPage from "@/pages/Auth/LoginPage"
import RegisterPage from "@/pages/Auth/RegisterPage"
import NotFoundPage from "@/pages/NotFoundPage"
import { lazy } from "react"
import { Route, Routes } from "react-router"

// dimuat saat dibutuhkan, bukan di awal
const CategoriesPage = lazy(() => import("@/pages/Category/CategoriesPage"))
const TaskDetailPage = lazy(() => import("@/pages/Task/TaskDetailPage"))
const TaskFormPage = lazy(() => import("@/pages/Task/TaskFormPage"))
const TaskListPage = lazy(() => import("@/pages/Task/TaskListPage"))
const ChangePasswordPage = lazy(() => import("@/pages/Account/ChangePasswordPage"))

function App() {
  return (
    <Routes>
      {/* bebas dibuka */}
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Route>

      <Route element={<Layout />}>
        {/* nanti harus login */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<TaskListPage />} />
          <Route path="/tasks/new" element={<TaskFormPage />} />
          <Route path="/tasks/:id/edit" element={<TaskFormPage />} />
          <Route path="/tasks/:id" element={<TaskDetailPage />} />
          <Route path="/categories" element={<CategoriesPage />} />
          <Route path="/account/password" element={<ChangePasswordPage />} />
        </Route>

        {/* alamat tidak dikenal */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
