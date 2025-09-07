import baseService from "../../infrastructure/service/base.service";

interface Props {
    src: string;
    alt: string;
    customClass?: string;
    back?: boolean;
}

export default function Image({ src, alt, customClass,back }: Props) {

    const path = back 
        ? baseService.baseUrl + '/static' + src
        : src

    return <img src={path} alt={alt} className={customClass} />
}
