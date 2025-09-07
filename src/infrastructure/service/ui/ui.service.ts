import axios from "axios";
import type { DynamicFormDefinition } from "../../../type/ui/ui.form";
import { DASHBOARD_PORTS } from "../../port/ui/dashboaard.port";
import type { Slidebar } from "../../../type/ui/api/dashboard.ui";
import baseService from "../base.service";

export default class UIService {

    constructor() {}

    public async getForm(portId: string, token?: string): Promise<DynamicFormDefinition> {
        const response = await axios.get(portId, { headers: { token:`${token}` } });
        return response.data;
    }

    public async getSlidebarOptions(token: string) {

        const result = await axios.get(`${DASHBOARD_PORTS.sidebar}`, { headers: { token } });

        if (result.status !== 200) {
            return [];
        }

        const entity = result.data as Slidebar[];
        return entity;
    } 

    public async getOptionsSelect(id: string, token: string, addUrl?: string) {
        const url = addUrl ? `${baseService.baseApiUrl}/select/${id}/${addUrl}` : `${baseService.baseApiUrl}/select/${id}/`;
        const result = await axios.get(url, { headers: { token } });
        return result.data;
    }

}
