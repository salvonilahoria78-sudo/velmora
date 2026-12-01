function EthnicDropdown() {

    const ethnicOptions = [
        {
            title: "Sarees",
            items: ["All Sarees", "Silk Sarees", "Cotton Sarees", "Bridal Sarees"]
        },
        {
            title: "Kurtis",
            items: ["All Kurtis", "Anarkali Kurtis", "Cotton Kurtis", "Long Kurtis"]
        },
        {
            title: "Lehengas",
            items: ["All Lehengas", "Bridal Lehengas", "Trending Lehengas"]
        },
        {
            title: "Suits & Dress Material",
            items: ["All Suits", "Cotton Suits", "Party Wear", "Dress Materials"]
        }
    ];

    return (
        <div className="absolute left-0 top-12 hidden group-hover:block w-[700px] bg-white shadow-xl border border-purple-100 rounded-b-xl p-5">

            <div className="grid grid-cols-4 gap-5">

                {ethnicOptions.map((option) => (
                    <div key={option.title}>

                        <h3 className="font-bold text-purple-700 mb-3">
                            {option.title}
                        </h3>

                        {option.items.map((item) => (
                            <p
                                key={item}
                                className="text-sm text-gray-600 mb-3 cursor-pointer hover:text-purple-700"
                            >
                                {item}
                            </p>
                        ))}

                    </div>
                ))}

            </div>

        </div>
    );
}

export default EthnicDropdown;