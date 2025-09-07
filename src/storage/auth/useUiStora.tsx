import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { GuiObjectCrud, GuiProfile, Slidebar } from '../../type/ui/api/dashboard.ui';
import UserService from '../../infrastructure/service/feature/user/user.service';
import type { HTTPRLoginResponse } from '../../type/http/res';
import type { User } from '../../type/feature/user/user';

// Define las interfaces para los datos que vienen del backend
interface SidebarData {
  // Aquí defines la estructura de datos que viene del backend
  // Por ejemplo:
  items: Slidebar[];
}

interface NavbarData {
  // Aquí defines la estructura de datos que viene del backend
  // Por ejemplo:
  logoUrl: string;
  links: { id: number; label: string; url: string }[];
}

interface UiState {
  // Estado y datos del sidebar
  sidebarData: SidebarData | null;
  isSidebarOpen: boolean;

  // Estado y datos de la navbar
  navbarData: NavbarData | null;
  isNavbarCollapsed: boolean;

  // Acciones para actualizar los datos
  setSidebarData: (data: SidebarData) => void;
  setNavbarData: (data: NavbarData) => void;

  // Acciones para cambiar el estado de la UI
  toggleSidebar: () => void;
  toggleNavbar: () => void;

  // Acciones para cruds
  setCrudData: (data: GuiObjectCrud[]) => void;
  crudData: GuiObjectCrud[];

  // Acciones para profile
  setProfileData: (data: GuiProfile) => void;
  profileData: GuiProfile | null;

  // Acción para limpiar todo el estado de la UI
  clearUi: () => void;

  //
  reload: (token: string) => Promise<User>;
}

const userService = new UserService();

const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      sidebarData: null,
      isSidebarOpen: true, // Estado inicial del sidebar

      navbarData: null,
      isNavbarCollapsed: false, // Estado inicial de la navbar

      profileData: null,
      crudData: [],

      setSidebarData: (data) => set({ sidebarData: data }),
      setNavbarData: (data) => set({ navbarData: data }),

      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      toggleNavbar: () => set((state) => ({ isNavbarCollapsed: !state.isNavbarCollapsed })),

      setCrudData: (data) => set({ crudData: data }),

      setProfileData: (data) => set({ profileData: data }),

      clearUi: () => set({
        sidebarData: null,
        isSidebarOpen: true, // Puedes resetearlo a su valor inicial
        navbarData: null,
        isNavbarCollapsed: false // Puedes resetearlo a su valor inicial
      }),

      reload: async (token: string) => {
        const result = await userService.getProfile(token) as HTTPRLoginResponse;

        // setSidebarData({ items: result.data.sidebar });
        // setCrudData(result.data.crud);
        // setProfileData(result.data.profile);
        set({
          sidebarData: { items:result.data.sidebar },
          crudData: result.data.crud,
          profileData: result.data.profile,
        });

        return result.data.user;
      },
    }),
    {
      name: 'ui-storage', // Nombre único para el localStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useUiStore;