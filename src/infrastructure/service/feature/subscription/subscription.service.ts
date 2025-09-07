import axios from "axios";
import { SUBSCRIPTION_USER_PORTS } from "../../../port/subscription.port";

export default class SubscriptionService {

    constructor() {}

    public async getSubscriptionRenovar(token: string) {
        const url = `${SUBSCRIPTION_USER_PORTS.myRenovar}`;
        const result = await axios.get(url, { headers: { token } });
        return result.data;
    }

}
