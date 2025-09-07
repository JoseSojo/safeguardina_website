import { Outlet, useNavigate } from '@tanstack/react-router'
import useAuthStore from '../../storage/auth/useAuthStorage';
import { toast } from 'react-toastify';
import DashboardLayout from './DashboardLayout';

export default function ProtectedLayout() {
    const { token } = useAuthStore();
    const navigate = useNavigate();

    if(!token) {
        toast.error("Debes iniciar sesión")
        return navigate({ to:"/" })
    }

    return <DashboardLayout><Outlet /></DashboardLayout>;
}