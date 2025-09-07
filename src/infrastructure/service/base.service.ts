
class BaseService {

    public baseUrl: string;
    public baseApiUrl: string;

    constructor() {
        this.baseUrl = import.meta.env.VITE_URL_APP || "http://localhost:3000";
        this.baseApiUrl = import.meta.env.VITE_URL_APP_API || "http://localhost:3000/api/v1";
    }
}

export default new BaseService();
