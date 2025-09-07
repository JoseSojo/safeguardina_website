import { Link } from "@tanstack/react-router";
import type { LinkProps } from "../../../type/ui/ui.link";

interface Props extends LinkProps {}

export default function LinkTo({ path, label, children, className }: Props) {

    const customClass = `
        ${className ? className : ''} link link-hover
    `;

    return (
        <Link
            to={path}
            className={customClass}
        >
            {children || label}
        </Link>
    );
}
