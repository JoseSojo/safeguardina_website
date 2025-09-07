/**
 * SERVICE: Auth
 * Solo ejecuta peticiones HTTP via axios o fetch
 * No se debe realizar ninguna lógica de negocio
 * No se debe realizar ninguna validación de datos
 * No se debe realizar ninguna transformación de datos
 * No se debe realizar ninguna manipulación de datos
 * 
 * Los datos deben llegar validados y transformados en el cliente
 * (ej. validación de campos obligatorios, tipos de datos, etc.)
 */

import axios from "axios";
import type { UserLogin, UserRegister } from "../../../../type/feature/user/user";
import { AUTH_PORTS } from "../../../port/auth.port";
import type { HTTPRError, HTTPRLoginResponse } from "../../../../type/http/res";



export default class AuthService {

    public async register(data: UserRegister) {
        const result = await axios.post(`${AUTH_PORTS.register}`, data);
        return {data:result.data}; 
    }

    public async login(data: UserLogin): Promise<HTTPRLoginResponse | HTTPRError> {
        const result = await axios.post(`${AUTH_PORTS.login}`, data);

        if (result.status !== 200) {
            return {
                data: null,
                message: result.data.message,
                error: true,
            };
        }

        const entity = result.data as HTTPRLoginResponse;
        return entity;
    }
}
