import baseService from "../service/base.service";

export const USER_PORTS = {
    // Rutas de perfil y abstracciones
    profile: baseService.baseApiUrl + '/users/profile',
    background: baseService.baseApiUrl + '/users/background',
    abstract: baseService.baseApiUrl + '/users/abstract',
    abstractCrudFicha: baseService.baseApiUrl + '/users/abstract/crud-ficha',
    abstractAll: baseService.baseApiUrl + '/users/abstract/all',
    abstractCrud: baseService.baseApiUrl + '/users/abstract/crud',
    abstractFicha: baseService.baseApiUrl + '/users/abstract/ficha',

    // Rutas CRUD básicas
    create: baseService.baseApiUrl + '/users',
    getProfile: baseService.baseApiUrl + '/users/profile',
    update: (id: string) => baseService.baseApiUrl + `/users/${id}`,
    password: (id: string) => baseService.baseApiUrl + `/users/password/${id}`,
    photo: (id: string) => baseService.baseApiUrl + `/users/profile/photo/${id}`,
    delete: (id: string) => baseService.baseApiUrl + `/users/${id}`,
    findById: (id: string) => baseService.baseApiUrl + `/users/${id}`,
    session: baseService.baseApiUrl + '/users/session',
    findAll: baseService.baseApiUrl + '/users', // Puede requerir parámetros de query, se manejarán en el cliente

    wallet: {
        getById: (id: string) => baseService.baseApiUrl + `/users/${id}/wallet`,
        getAll: baseService.baseApiUrl + '/users/wallet',
    },

    // Rutas de formularios
    form: {
        create: baseService.baseApiUrl + '/users/form/create',
        login: baseService.baseApiUrl + '/users/form/login',
        profile: baseService.baseApiUrl + '/users/form/profile',
        background: baseService.baseApiUrl + '/users/form/background',
        restorePassword: baseService.baseApiUrl + '/users/form/restore-password',
    },
};

export const USER_CONTACT_PORTS = {
    // Rutas CRUD de contactos para un usuario específico
    create: (userId: string) => baseService.baseApiUrl + `/users/${userId}/contacts`,
    update: (userId: string, id: string) => baseService.baseApiUrl + `/users/${userId}/contacts/${id}`, // userId se pasará en el cuerpo o se asumirá del contexto
    delete: (userId: string, id: string) => baseService.baseApiUrl + `/users/${userId}/contacts/${id}`, // userId se pasará en el cuerpo o se asumirá del contexto
    findByUser: (userId: string) => baseService.baseApiUrl + `/users/${userId}/contacts`, // Puede requerir parámetros de query
    setPrimary: (id: string, userId: string) => baseService.baseApiUrl + `/users/${userId}/contacts/${id}/set-primary`,
};

export const USER_ADDRESS_PORTS = {
    // Rutas CRUD de direcciones para un usuario específico
    create: (userId: string) => baseService.baseApiUrl + `/users/${userId}/addresses`,
    update: (userId: string, id: string) => baseService.baseApiUrl + `/users/${userId}/addresses/${id}`, // userId se pasará en el cuerpo o se asumirá del contexto
    delete: (userId: string, id: string) => baseService.baseApiUrl + `/users/${userId}/addresses/${id}`, // userId se pasará en el cuerpo o se asumirá del contexto
    findByUser: (userId: string) => baseService.baseApiUrl + `/users/${userId}/addresses`, // Puede requerir parámetros de query
    setPrimary: (id: string, userId: string) => baseService.baseApiUrl + `/users/${userId}/addresses/${id}/set-primary`,
};

export const USER_PAYMENT_METHOD_PORTS = {
    create: `${baseService.baseApiUrl}/payment-methods/by-user/`,
    delete: (id: string) => `${baseService.baseApiUrl}/payment-methods/by-user/${id}`,
    findByUser: (userId: string) => `${baseService.baseApiUrl}/payment-methods/by-user/user/${userId}`,
    findAll: (userId?: string) => userId ? `${baseService.baseApiUrl}/payment-methods/by-user/users/${userId}` : `${baseService.baseApiUrl}/payment-methods/by-user`,
};
