import {
    FaTruck,
    FaShieldAlt,
    FaUndo,
    FaHeadset
} from "react-icons/fa";

function TrustBadges() {

    const badges = [
        {
            title: "Free Shipping",
            description: "On orders over ₹499",
            icon: FaTruck,
            color: "text-[#A45185]",
            bg: "bg-[#FBEAF2]"
        },
        {
            title: "Quality You Can Trust",
            description: "Carefully selected beauty essentials",
            icon: FaShieldAlt,
            color: "text-[#704478]",
            bg: "bg-[#F1E8F8]"
        },
        {
            title: "Easy Returns",
            description: "Shop with peace of mind",
            icon: FaUndo,
            color: "text-[#C46D91]",
            bg: "bg-[#FFF0F4]"
        },
        {
            title: "Here to Help",
            description: "We're happy to assist you",
            icon: FaHeadset,
            color: "text-[#8A5A98]",
            bg: "bg-[#F4EDFA]"
        }
    ];

    return (
        <section className="border-y border-[#F0E1EC] bg-[#FFFCFA] py-8 sm:py-10">

            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 md:grid-cols-4 lg:px-8">

                {badges.map((badge) => {
                    const Icon = badge.icon;

                    return (
                        <div
                            key={badge.title}
                            className="group flex items-center justify-center gap-3 transition duration-300 hover:-translate-y-1"
                        >

                            {/* Icon */}
                            <div
                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white shadow-sm transition duration-300 group-hover:scale-110 ${badge.bg} ${badge.color}`}
                            >
                                <Icon size={19} />
                            </div>

                            {/* Text */}
                            <div>
                                <h4 className="text-sm font-bold text-[#35252F]">
                                    {badge.title}
                                </h4>

                                <p className="mt-1 text-xs leading-relaxed text-[#806D79]">
                                    {badge.description}
                                </p>
                            </div>

                        </div>
                    );
                })}

            </div>

        </section>
    );
}

export default TrustBadges;