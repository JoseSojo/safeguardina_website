import axios from "axios";
import { USER_PORTS } from "../../../port/user.port";
import type { UserCreate } from "../../../../type/feature/user/user";

export default class UserService {

    constructor() {}

    public async getProfile(token: string) {
        const url = `${USER_PORTS.getProfile}`;
        const result = await axios.get(url, { headers: { token } });
        return result.data;
    }

    public async create(data: UserCreate, token: string) {
        const url = `${USER_PORTS.create}`;
        const result = await axios.post(url, data,{ headers: { token } });
        return result.data;
    }

    public async update(id: string, data: UserCreate, token: string) {
        const url = `${USER_PORTS.update(id)}`;
        const result = await axios.put(url, data,{ headers: { token } });
        return result.data;
    }

    public async delete(id: string, token: string) {
        const url = `${USER_PORTS.delete(id)}`;
        const result = await axios.delete(url, { headers: { token } });
        return result.data;
    }

    public async findById(id: string, token: string) {
        const url = `${USER_PORTS.findById(id)}`;
        const result = await axios.get(url, { headers: { token } });
        return result.data;
    }

    public async findAll(token: string) {
        const url = `${USER_PORTS.findAll}`;
        const result = await axios.get(url, { headers: { token } });
        return result.data;
    }
}
