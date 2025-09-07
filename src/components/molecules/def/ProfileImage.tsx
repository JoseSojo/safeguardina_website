import baseService from "../../../infrastructure/service/base.service";
import useAuthStore from "../../../storage/auth/useAuthStorage";
import Image from "../../atoms/Image";

interface Props {
    src?: string | null;
    size?: string;
    customClass?: string;
}

export default function ProfileImage({ size, customClass }: Props) {

    const { user } = useAuthStore();

    const path = user && user.profileReference && user.profileReference.name ? `${baseService.baseUrl}/static/${user.profileReference.name}` : "/profile.png";
    const cls = ` ${customClass ? customClass : `${size ? `${size}` : 'w-8'} h-full rounded object-cover`}`;

    return <div className="avatar">
        <div className={cls}>
            <Image src={path} alt="avatar" />
        </div>
    </div>
}
