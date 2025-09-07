import { USER_ADDRESS_PORTS } from "../../../infrastructure/port/user.port";
import type { User } from "../../../type/feature/user/user";
import CardLayout from "../../layout/card.layout";
import CustomFormAddress from "../form/CustomFormAddress";

interface Props {
    user: User;
}

export default function AddressDataProfile({ user }: Props) {

    const address = user.addresses ? user.addresses[0] : null;

    return (
        address
            ? <CardLayout full>
                <ul>
                    <li>Calle: <strong>{address.street}</strong></li>
                    <li>Ciudad: <strong>{address.city.name}</strong></li>
                    <li>Estado: <strong>{address.state.name}</strong></li>
                    <li>Pais: <strong>{address.country.name}</strong></li>
                </ul>
            </CardLayout>
            : <CardLayout full>
                <CustomFormAddress submitPath={USER_ADDRESS_PORTS.create(user.id)} type="post" />
            </CardLayout>
    )
}

