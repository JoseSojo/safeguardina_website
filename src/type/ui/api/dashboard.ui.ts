import type { IconType } from "../icons";

export type DEF_OBJECT_SUPPORTED =
    | 'user'
    | 'user-address'
    | 'user-subscription'
    | 'user-password'
    | 'user-contact'
    | 'profile'
    | 'subscription'
    | 'subscription-by-user'
    | 'subscription-by-payment'
    | 'subscription-plan'
    | 'wallet'
    | 'country';

export type DEF_PATH =
    | '/dashboard/profile'
    | '/dashboard/profile/address'
    | '/dashboard/profile/contact'
    | '/dashboard/profile/wallet'
    | '/dashboard/profile/subscription'
    | '/dashboard/profile/password'
    | '/dashboard/subscription'
    | '/dashboard/subscription/by-user'
    | '/dashboard/subscription/by-payment'
    | '/dashboard/wallet'
    | '/dashboard/user'
    | '/dashboard/'

export type DEF_FORM_ID =
    | 'subscription-by-user-update-admin'
    | 'subscription-by-user-renovar'
    | 'user-create'
    | 'user-create-admin'
    | 'user-update'
    | 'user-delete'
    | 'user-list'
    | 'user-password'
    | 'user-photo'
    | 'user-background'
    | 'user-address-create'
    | 'user-address-update'
    | 'user-address-delete'
    | 'user-address-list'
    | 'user-contact-create'
    | 'user-contact-update'
    | 'user-contact-delete'
    | 'user-contact-list'
    | 'user-payment-method-create'
    | 'user-payment-method-update'
    | 'user-payment-method-delete'
    | 'user-payment-method-list'
    | 'payment-method-create'
    | 'payment-method-update'
    | 'payment-method-delete'
    | 'payment-method-list'
    | 'subscription-create'
    | 'subscription-update'
    | 'subscription-delete'
    | 'subscription-list'
    | 'subscription-by-user-create'
    | 'subscription-by-user-update'
    | 'subscription-by-user-delete'
    | 'subscription-by-user-list'
    | 'subscription-by-payment-create'
    | 'subscription-by-payment-update'
    | 'subscription-by-payment-delete'
    | 'subscription-by-payment-list'
    | 'subscription-plan-create'
    | 'subscription-plan-update'
    | 'subscription-plan-delete'
    | 'subscription-plan-list'
    | 'wallet-create'
    | 'wallet-update'
    | 'wallet-delete'
    | 'wallet-list'
    | 'country-create'
    | 'country-update'
    | 'country-delete'
    | 'country-list'

    | 'market-coupon-create'
    | 'market-coupon-update'
    | 'market-category-create'
    | 'market-category-update'
    | 'market-review-create'
    | 'market-review-update'
    | 'market-product-create'
    | 'market-product-update'
    | 'market-transaction-create'
    | 'market-transaction-update'
    | 'market-transaction-aproved'
    | 'market-transaction-decline'

export interface AbstractFormData {
    formId: DEF_FORM_ID
}

export interface SlidebarChild {
    path: DEF_PATH;
    label: string;
    icon: IconType;
}

export interface Slidebar {
    path: DEF_PATH;
    label: string;
    icon: IconType;
    childs?: SlidebarChild[];
}

export interface Navbar { }

export interface GuiProfile {
    profile: GuiObjectCrud | null,
    addres: GuiObjectCrud | null,
    contact: GuiObjectCrud | null,
    subscription: GuiObjectCrud | null,
    wallet: GuiObjectCrud | null,
    security: GuiObjectCrud | null,
}

export interface ActionsCrud {
    create: boolean;
    update: boolean;
    delete: boolean;
    list: boolean;
}

export interface ActionsParamCrud {
    create: string;
    update: string;
    delete: string;
    list: string;
}

export interface GuiObjectCrud {
    actions: ActionsCrud,
    form: AbstractFormData,
    title: string;
    icon: string;
    object: DEF_OBJECT_SUPPORTED;
    usePath: DEF_PATH
}

export interface GuiObjectUniqueCrud {
    actions: {
        create: boolean;
        update: boolean;
        delete: boolean;
        list: boolean; // listar filtrar y ficha
    },
    title: string;
    icon: string;
    object: DEF_OBJECT_SUPPORTED;
    usePath: DEF_PATH
}

export interface GuiDashboardFicha extends GuiObjectCrud {
    internalCrud: GuiObjectCrud[];
}
