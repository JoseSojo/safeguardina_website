import FilterMarket from "../../../components/organims/market/FilterMarket";
import MainExplorerPage from "../../../components/organims/market/MainExplorerPage";
import PublicFooter from "../../../components/organims/public/PublicFooter";
import PublicHeader from "../../../components/organims/public/PublicHeader";

export default function ExplorerPublicPage() {

    return (
        <>
            <div
                className="bg-gray-50 text-darkgray font-sans"
            >
                {/* Header/Navigation */}
                <PublicHeader />

                <main className="container main-content mx-auto mb-10">
                    <FilterMarket />
                    <MainExplorerPage />
                </main>

                <PublicFooter />

            </div>
        </>
    )
}
