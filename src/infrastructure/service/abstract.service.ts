import axios from "axios";

export default class AbstractService {

    constructor() {}

    public async getList (path: string, token: string) {
        const result = await axios.get(path, { headers: { token } });
        return result.data;
    }


}
