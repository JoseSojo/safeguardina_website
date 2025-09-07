import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import { useEffect } from 'react'
import ProtectedLayout from '../components/layout/ProtecLayout'
import HomePage from './public/HomePage'
import LoginPage from './public/LoginPage'
import RestorePasswordPage from './public/RestorePasswordPage'
import RegisterPage from './public/RegisterPage'
import DashboardPage from './private/DashboardPage'
import ProfilePage from './private/ProfilePage'
import SubscriptionPage from './private/subscription/SubscriptionPage'
import PaymentMethodPage from './private/user/PaymentMethodPage'
import WalletPage from './private/user/WalletPage'
import SubscriptionPlanPage from './private/admin/subscription/SubscriptionPlanPage'
import SubscriptionPaymentPage from './private/admin/subscription/SubscriptionPaymentPage'
import SubscriptionUserPage from './private/admin/subscription/SubscriptionUserPage'
import AdminWalletPage from './private/admin/user/WalletPage'
import AdminUserPage from './private/admin/user/UserPage'
import UserUniquePage from './private/admin/user/UserUniquePage'
import AdminPaymentMethodPage from './private/admin/payment-method/PaymentMethodPage'
import GeografiaPage from './private/admin/geo/GeografiaPage'
import RegionPage from './private/admin/geo/RegionPage'
import CountryPage from './private/admin/geo/CountryPage'
import StatesPage from './private/admin/geo/StatePage'
import CityPage from './private/admin/geo/CityPage'
import SubscriptionDashbaord from './private/admin/subscription/SubscriptionDashbaord'
import AdminDashboardPage from './private/admin/AdminDashboardPage'
import RegionFichaPage from './private/admin/geo/ficha/RegionFichaPage'
import CountryFichaPage from './private/admin/geo/ficha/CountryFichaPage'
import StateFichaPage from './private/admin/geo/ficha/StateFichaPage'
import CityFichaPage from './private/admin/geo/ficha/CityFichaPage'
import ProductFichaAdminPage from './private/admin/market/ficha/ProductAdminFichaPage'
import ProductAdminPage from './private/admin/market/ProductAdminPage'
import ReviewAdminPage from './private/admin/market/ReviewAdminPage'
import CouponAdminPage from './private/admin/market/CouponAdminPage'
import CategoryAdminPage from './private/admin/market/CategoryAdminPage'
import TransactionAdminPage from './private/admin/market/TransactionFichaPage'
import MarketDashboardAdminPage from './private/admin/market/MarketDashboardAdminPage'
import MarketplacePage from './public/marketplace/MarketplacePage'
import ExplorerPublicPage from './public/marketplace/ExplorerPage'

//
const rootRoute = createRootRoute({
  component: () => <Outlet />,
})

// Layout privado
const privateLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashboard',
  component: ProtectedLayout,
})

// Armar árbol
const routeTree = rootRoute.addChildren([
  createRoute({ getParentRoute: () => rootRoute, path: '/', component: HomePage }),
  createRoute({ getParentRoute: () => rootRoute, path: '/login', component: LoginPage }),
  createRoute({ getParentRoute: () => rootRoute, path: '/restore', component: RestorePasswordPage }),
  createRoute({ getParentRoute: () => rootRoute, path: '/register', component: RegisterPage }),
  createRoute({ getParentRoute: () => rootRoute, path: '/marketplace', component: MarketplacePage }),
  createRoute({ getParentRoute: () => rootRoute, path: '/explorer', component: ExplorerPublicPage }),
  privateLayoutRoute.addChildren([
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/', component: DashboardPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/profile', component: ProfilePage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/subscription', component: SubscriptionPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/payment-method', component: PaymentMethodPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/wallet', component: WalletPage }),
    // ADMINISTRACION
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/subscription/', component: SubscriptionDashbaord }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/subscription/plan', component: SubscriptionPlanPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/subscription/by-user', component: SubscriptionUserPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/subscription/by-payment', component: SubscriptionPaymentPage }),

    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/wallet/', component: AdminWalletPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/user/', component: AdminUserPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/user/$id', component: UserUniquePage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/payment-method', component: AdminPaymentMethodPage }),

    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/', component: AdminDashboardPage }),

    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/geo', component: GeografiaPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/geo/region', component: RegionPage }),
    // createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/geo/subregion', component: SubRegionPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/geo/country', component: CountryPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/geo/state', component: StatesPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/geo/city', component: CityPage }),

    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/geo/region/$id', component: RegionFichaPage }),
    // createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/geo/subregion/$id', component: SubRegionPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/geo/country/$id', component: CountryFichaPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/geo/state/$id', component: StateFichaPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/geo/city/$id', component: CityFichaPage }),

    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/market/', component: MarketDashboardAdminPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/market/transaction', component: TransactionAdminPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/market/category', component: CategoryAdminPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/market/coupon', component: CouponAdminPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/market/review', component: ReviewAdminPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/market/product', component: ProductAdminPage }),
    createRoute({ getParentRoute: () => privateLayoutRoute, path: '/admin/market/product/$id', component: ProductFichaAdminPage }),

  ]),
])

export const router = createRouter({ routeTree })


export default function AppRouter() {
//   const init = useGlobalStore((state) => state.init);

  useEffect(() => {
    // init(); // se ejecuta solo una vez
  }, []);

  // if (!store) return <LoadingScreen isVisible message='cargando configuracion' />;

  return <>
    <RouterProvider router={router} />
    {/* <ModalLayout /> */}
  </>;
}

