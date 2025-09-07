import BaseService from "../service/base.service";

export const AUTH_PORTS = {
  register: BaseService.baseApiUrl + '/auth/register',
  login: BaseService.baseApiUrl + '/auth/login',
};