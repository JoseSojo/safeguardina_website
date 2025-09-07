import baseService from "../service/base.service";

export const SUBSCRIPTION_PLAN_PORTS = {
  create: baseService.baseApiUrl + '/subscription-plans',
  update: (id: string) => baseService.baseApiUrl + `/subscription-plans/${id}`,
  delete: (id: string) => baseService.baseApiUrl + `/subscription-plans/${id}`,
  findById: (id: string) => baseService.baseApiUrl + `/subscription-plans/${id}`,
  findAll: baseService.baseApiUrl + '/subscription-plans', // Maneja parámetros de query para filtros y paginación
  getFormCreate: baseService.baseApiUrl + '/subscription-plans/form/create',
};

export const SUBSCRIPTION_USER_PORTS = {
  create:baseService.baseApiUrl +  '/user-subscriptions',
  renove:baseService.baseApiUrl +  '/user-subscriptions/renove',
  my:baseService.baseApiUrl +  '/user-subscriptions/my',
  myRenovar:baseService.baseApiUrl +  '/user-subscriptions/my-renovar',
  update: (id: string) => baseService.baseApiUrl +  `/user-subscriptions/${id}`,
  updateSession: baseService.baseApiUrl +  `/user-subscriptions/session`,
  softDelete: (id: string) => baseService.baseApiUrl + `/user-subscriptions/${id}`,
  findById: (id: string) => `/user-subscriptions/${id}`,
  findAll:baseService.baseApiUrl +  '/user-subscriptions', // Maneja parámetros de query para filtros y paginación
  findActiveByUser: (userId: string) => baseService.baseApiUrl + `/user-subscriptions/active/${userId}`,
  setAutoRenew: (id: string) => baseService.baseApiUrl + `/user-subscriptions/${id}/auto-renew`, 
  updateStatus: (id: string) => baseService.baseApiUrl + `/user-subscriptions/${id}/status`,
  getFormCreate:baseService.baseApiUrl +  '/user-subscriptions/form/create',

  findPreAll:baseService.baseApiUrl +  '/user-subscriptions/preall', // Maneja parámetros de query para filtros y paginación
};

export const SUBSCRIPTION_PAYMENT_PORTS = {
  create:baseService.baseApiUrl + '/subscription-payments',
  update:(id: string) => baseService.baseApiUrl + `/subscription-payments/${id}`,
  delete:(id: string) => baseService.baseApiUrl + `/subscription-payments/${id}`,
  findById: (id: string) => `/subscription-payments/${id}`,
  findAll:baseService.baseApiUrl +  '/subscription-payments', // Maneja parámetros de query para filtros y paginación
  getFormCreate:baseService.baseApiUrl +  '/subscription-payments/form/create',
};