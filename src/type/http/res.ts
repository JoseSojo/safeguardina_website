import type { User } from "../feature/user/user";
import type { GuiObjectCrud, GuiProfile, Slidebar } from "../ui/api/dashboard.ui";

export interface HttpResponse<T> {
    data: T;
    message: string;
    error?: boolean;
}

export interface HTTPRLogin {
    token: string; 
    user: User, 
    sidebar: Slidebar[], 
    navbar: any,
    profile: GuiProfile,
    crud: GuiObjectCrud[]
}

export interface HTTPRLoginResponse extends HttpResponse<HTTPRLogin> {}

export interface HTTPRError extends HttpResponse<any> {}
