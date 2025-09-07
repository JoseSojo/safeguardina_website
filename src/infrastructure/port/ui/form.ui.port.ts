import BaseService from "../../service/base.service";

export const UI_FORM_PORTS = {
  // Rutas para formularios
  user_login: BaseService.baseApiUrl + '/users/form/login',
  user_create: BaseService.baseApiUrl + '/users/form/create',
  user_restorePassword: BaseService.baseApiUrl + '/users/form/restore-password',

  user_profile: BaseService.baseApiUrl + '/users/form/profile',
  user_background: BaseService.baseApiUrl + '/users/form/background',

  user_update: BaseService.baseApiUrl + '/users/form/update',
  user_address: BaseService.baseApiUrl + '/users/form/address',
  user_contact: BaseService.baseApiUrl + '/users/form/contact',

};

export type AllAuthPorts = typeof UI_FORM_PORTS[keyof typeof UI_FORM_PORTS];
