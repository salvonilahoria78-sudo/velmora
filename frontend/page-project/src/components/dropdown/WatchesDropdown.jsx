function WatchesDropdown() {
    const watchesOptions = [
        {
            title: "Men's Watches",
            items: ["Analog Watches", "Digital Watches", "Sports Watches", "Luxury Watches"]
        },
        {
            title: "Women's Watches",
            items: ["Classic Watches", "Fashion Watches", "Bracelet Watches", "Digital Watches"]
        },
        {
            title: "Smart Watches",
            items: ["Fitness Watches", "Bluetooth Watches", "Smart Bands", "Sports Smartwatches"]
        },
        {
            title: "Watch Accessories",
            items: ["Watch Straps", "Watch Boxes", "Replacement Bands", "Watch Cases"]
        }
    ];

    return (
        <div className="absolute left-0 top-12 hidden group-hover:block w-[700px] bg-white shadow-xl border border-purple-100 rounded-b-xl p-5">

            <div className="grid grid-cols-4 gap-5">
                {watchesOptions.map((option) => (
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

export default WatchesDropdown;