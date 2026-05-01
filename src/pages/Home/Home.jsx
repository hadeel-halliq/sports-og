import AboutSection from "./components/AboutSection";
import VideoShowcaseSection from "./components/VideoShowcaseSection";
import HeroSection from "./components/HeroSection";
import ShopByCategory from "./components/ShopByCategory";
import SpecialProducts from "./components/SpecialProducts";
import AllProducts from "./components/AllProducts";
import OpinionSection from "../../components/common/OpinionSection"

export default function Home() {
    return (
        <div className="z-20">
            <HeroSection/>
            <ShopByCategory/>
            <AboutSection/>
            <VideoShowcaseSection/>
            <SpecialProducts/>
            <AllProducts/>
            <OpinionSection/>
        </div>
    )
}

