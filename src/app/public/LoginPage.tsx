import Text from "../../components/atoms/text/text.atom";
import LoginForm from "../../components/organims/form/login.form";
import PublicFooter from "../../components/organims/public/PublicFooter";
import PublicHeader from "../../components/organims/public/PublicHeader";

export default function LoginPage() {

    return (
        <>
            <div className="">
                <PublicHeader />
                <div className="pt-24 flex flex-col items-center justify-center pb-20 bg-gray-50">
                    <Text as="h2" size="xl" className="text-2xl mb-3 font-black">Iniciar sesion</Text>
                    <LoginForm />
                </div>
                <PublicFooter />
            </div >
        </>
    )
}
