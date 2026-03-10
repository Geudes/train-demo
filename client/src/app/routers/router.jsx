import { createBrowserRouter } from "react-router"
import Layout from "../layouts/Layout"
import AdsPage from "../../pages/ads/AdsPage"
import AdPage from "../../pages/ads/AdPage"
import CategoriesPage from "../../pages/categories/CategoriesPage"
import FavoritesPage from "../../pages/favorites/FavoritesPage"
import OrdersPage from "../../pages/orders/OrdersPage"
import ProfilePage from "../../pages/profile/ProfilePage"
import LoginPage from "../../pages/auth/LoginPage"
import RegisterPage from "../../pages/auth/RegisterPage"

const router = createBrowserRouter([{
    path: '/',
    element: <Layout />,
    children: [
        {
            index: true,
            element: <AdsPage />
        },
        {
            path: '/ads',
            element: <AdsPage />
        },
        {
            path: '/ads/:id',
            element: <AdPage />
        },
        {
            path: '/categories',
            element: <CategoriesPage />
        },
        {
            path: '/favorites',
            element: <FavoritesPage />
        },
        {
            path: '/orders',
            element: <OrdersPage/>
        },
        {
            path: '/profile',
            element: <ProfilePage />
        },
        {
            path: '/auth/login',
            element: <LoginPage />
        },
        {
            path: '/auth/registration',
            element: <RegisterPage />
        },
    ]
}])

export default router