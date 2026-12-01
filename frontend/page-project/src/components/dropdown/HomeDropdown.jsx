function HomeDropdown() {
    const homeOptions = [
        {
            title: "Home Decor",
            items: ["Wall Decor", "Wall Hangings", "Clocks", "Mirrors"]
        },
        {
            title: "Bedding",
            items: ["Bedsheets", "Pillow Covers", "Blankets", "Comforters"]
        },
        {
            title: "Kitchen & Dining",
            items: ["Dinner Sets", "Mugs", "Water Bottles", "Kitchen Tools"]
        },
        {
            title: "Home Furnishing",
            items: ["Curtains", "Cushion Covers", "Carpets", "Door Mats"]
        }
    ];

    return (
        <div className="absolute left-0 top-12 hidden group-hover:block w-[700px] bg-white shadow-xl border border-purple-100 rounded-b-xl p-5">

            <div className="grid grid-cols-4 gap-5">
                {homeOptions.map((option) => (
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

export default HomeDropdown;