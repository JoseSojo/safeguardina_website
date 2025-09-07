import RandomCategoryProducts from "../../../components/molecules/market/ByCategorySection";
import CategoryCartSection from "../../../components/molecules/market/CategoryCartSection";
import FilterSection from "../../../components/molecules/market/FilterSection";
import FeaturedProducts from "../../../components/molecules/market/HighilshtsListSection";
// import CategoryListNavbar from "../../../components/molecules/market/CategoryListNavbar";
import MarketHeroSection from "../../../components/molecules/market/MarketHeroSection";
import RecommendedSection from "../../../components/molecules/market/RecomendedSection";
import PublicFooter from "../../../components/organims/public/PublicFooter";
import PublicHeader from "../../../components/organims/public/PublicHeader";

export default function MarketplacePublicPage() {

    return (
        <>
            <div
                className="bg-gray-50 text-darkgray font-sans"
            >
                {/* Header/Navigation */}
                <PublicHeader />
                {/* <CategoryListNavbar /> */}

                <main className="min-h-screen container w-full m-auto mt-5">
                    <MarketHeroSection />
                    <FilterSection />
                    <CategoryCartSection />

                    <RecommendedSection />
                    <FeaturedProducts />
                    <RandomCategoryProducts />
                </main>

                <PublicFooter />

            </div>
        </>
    )
}
