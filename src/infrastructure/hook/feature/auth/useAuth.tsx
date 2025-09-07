import { toast } from "react-toastify";
import type { UserLogin, UserRegister } from "../../../../type/feature/user/user";
import AuthService from "../../../service/feature/auth/auth.service";
import axios from "axios";
import useAuthStore from "../../../../storage/auth/useAuthStorage";

const service = new AuthService();

export default function useAuth() {

    const { setToken, setUser, clearAuth } = useAuthStore();

    const executeLogin = async (data: UserLogin) => {
        try {
            const result = await service.login(data);
            if (result.error) return toast.error(result.message);

            setToken(result.data.token);
            setUser(result.data.user);

            toast.success('Sesión iniciada con éxito.');
            return result;
        } catch (error: any) {
            if (axios.isAxiosError(error) && error.response) {
                // error.response.data es donde el backend envía su mensaje de error
                console.error("Error del backend:", error.response.data);
                // Puedes lanzar un nuevo error con el mensaje del backend
                toast.error(error.response.data.message || 'Ocurrió un error inesperado');
            }

            // Para otros tipos de errores (ej. de red)
            console.error("Error al conectar:", error.message);
            return {  error: true, message: 'No se pudo conectar con el servidor.' };
        }
    }

    const executeRegister = async (data: UserRegister) => {
        // if (!data.email || !data.password) return toast.error('Por favor, completa todos los campos.');
        // if (!data.email.includes('@')) return toast.error('El correo electrónico no es válido.');
        // if (!data.password.length) return toast.error('La contraseña no puede estar vacía.');

        try {
            const result = await service.register(data);
            // if (result.error) return toast.error(result.message);

            toast.success('Cuenta creada con éxito.');
            return result;
        } catch (error: any) {
            if (axios.isAxiosError(error) && error.response) {
                // error.response.data es donde el backend envía su mensaje de error
                console.error("Error del backend:", error.response.data);
                // Puedes lanzar un nuevo error con el mensaje del backend
                toast.error(error.response.data.message || 'Ocurrió un error inesperado');
            }

            // Para otros tipos de errores (ej. de red)
            console.error("Error al conectar:", error.message);
            throw new Error('No se pudo conectar con el servidor.');
        }
    }

    const executeLogout = () => {
        clearAuth();
        toast.info('Sesión cerrada.');
    };

    return {
        executeLogin,
        executeRegister,
        executeLogout
    }
}
