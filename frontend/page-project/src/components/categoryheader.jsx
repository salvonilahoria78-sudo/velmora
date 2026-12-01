import EthnicDropdown from "./dropdown/EthnicDropdown";
import PopularDropdown from "./dropdown/PopularDropdown";
import WomenDropdown from "./dropdown/WomenDropdown";
import MenDropdown from "./dropdown/MenDropdown";
import KidsDropdown from "./dropdown/KidsDropdown";
import HomeDropdown from "./dropdown/HomeDropdown";
import BeautyDropdown from "./dropdown/BeautyDropdown";
import JewelleryDropdown from "./dropdown/JewelleryDropdown";
import BagsDropdown from "./dropdown/BagsDropdown";
import ElectronicsDropdown from "./dropdown/ElectronicsDropdown";
import WatchesDropdown from "./dropdown/WatchesDropdown";
function CategoryHeader() {
    const navcategories = [
        "Ethnic Wear",
        "Women Western",
        "Men",
        "Kids",
        "Home",
        "Beauty",
        "Jewellery",
        "Bags",
        "Electronics",
        "Watches"
    ];

  
    return (

        <header className="sticky top-20 z-30 w-full backdrop-blur-md border-b border-purple-100 shadow-xs bg-purple-200">

            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-start gap-5 text-sm font-semibold">

                {/* Popular Dropdown */}
                <div className="relative group h-full flex items-center">

                    <span className="cursor-pointer hover:text-purple-700">
                        Popular
                    </span>
                    <PopularDropdown />

                   
                </div>
                {navcategories.map((category) => (
    <div key={category} className="relative group h-full flex items-center">

        <span className="cursor-pointer hover:text-purple-700">
            {category}
        </span>

      {category === "Ethnic Wear" && <EthnicDropdown />}
      {category === "Women Western" && <WomenDropdown />}
        {category === "Men" && <MenDropdown />}
        {category === "Kids" && <KidsDropdown />}
        {category === "Home" && <HomeDropdown />}
        {category === "Beauty" && <BeautyDropdown />}
        {category === "Jewellery" && <JewelleryDropdown />}
        {category === "Bags" && <BagsDropdown />}
        {category === "Electronics" && <ElectronicsDropdown />}
        {category === "Watches" && <WatchesDropdown />}
    </div>
))}


            </nav>

        </header>
    );
}

export default CategoryHeader;