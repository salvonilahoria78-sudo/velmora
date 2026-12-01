function BagsDropdown() {
    const bagsOptions = [
        {
            title: "Handbags",
            items: ["Tote Bags", "Shoulder Bags", "Sling Bags", "Crossbody Bags"]
        },
        {
            title: "Travel Bags",
            items: ["Backpacks", "Duffle Bags", "Travel Bags", "Laptop Bags"]
        },
        {
            title: "Wallets",
            items: ["Women's Wallets", "Men's Wallets", "Card Holders", "Coin Purses"]
        },
        {
            title: "Occasion Bags",
            items: ["Party Bags", "Clutches", "Evening Bags", "Wedding Bags"]
        }
    ];

    return (
        <div className="absolute left-0 top-12 hidden group-hover:block w-[700px] bg-white shadow-xl border border-purple-100 rounded-b-xl p-5">

            <div className="grid grid-cols-4 gap-5">
                {bagsOptions.map((option) => (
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

export default BagsDropdown;