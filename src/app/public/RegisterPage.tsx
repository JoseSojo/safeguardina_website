import Text from "../../components/atoms/text/text.atom";
import RegisterForm from "../../components/organims/form/register.form";
import PublicFooter from "../../components/organims/public/PublicFooter";
import PublicHeader from "../../components/organims/public/PublicHeader";

export default function RegisterPage() {

    return (
        <>
            <div className="">
                <PublicHeader />
                <div className="pt-24 flex flex-col items-center justify-center pb-20 bg-gray-50">
                    <Text as="h2" size="xl" className="text-2xl mb-3 font-black">Crear Cuenta</Text>
                    <RegisterForm />
                </div>
                <PublicFooter />
            </div >
        </>
    )
}
