import baseService from "../service/base.service";

export const PAYMENT_METHOD_PORTS = {
  create: baseService.baseApiUrl + '/payment-methods',
  update: (id: string) => baseService.baseApiUrl + `/payment-methods/${id}`,
  softDelete: (id: string) => baseService.baseApiUrl + `/payment-methods/${id}`,
  findById: (id: string) => baseService.baseApiUrl + `/payment-methods/${id}`,
  findAll: baseService.baseApiUrl + '/payment-methods', // Maneja parámetros de query para filtros y paginación
  findByUserSession: baseService.baseApiUrl + '/payment-methods/session',
};