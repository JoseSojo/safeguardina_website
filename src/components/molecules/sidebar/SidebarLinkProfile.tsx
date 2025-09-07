import LinkTo from "../../atoms/navigation/link.atom";
import ProfileImage from "../def/ProfileImage";

interface Props {
    src?: string | null;
    label: string;
}

export default function SidebarLinkProfile({ label, src }: Props) {

    return (
        <LinkTo path="/dashboard/profile" className="p-4 border-t">
            <div className="flex items-center">
                <ProfileImage customClass="w-10 h-10 rounded-full" size={`w-20`} src={(src) ?? null} />

                <div className="ml-3 nav-text">
                    <p className="text-sm font-medium text-gray-800">{label}    </p>
                    <p className="text-xs text-gray-500">Pro Plan</p>
                </div>
            </div>
        </LinkTo>
    )
}
