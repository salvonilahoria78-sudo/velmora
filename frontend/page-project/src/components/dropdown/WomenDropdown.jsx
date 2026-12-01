function WomenDropdown() {
    const womenOptions = [
        {
            title: "Topwear",
            items: ["Tops", "T-Shirts", "Shirts", "Kurtis"]
        },
        {
            title: "Bottomwear",
            items: ["Jeans", "Trousers", "Shorts", "Leggings"]
        },
        {
            title: "Dresses",
            items: ["Casual Dresses", "Party Wear", "Maxi Dresses", "Gowns"]
        },
        {
            title: "Western Wear",
            items: ["Jumpsuits", "Co-ord Sets", "Skirts", "Blazers"]
        }
    ];

    return (
        <div className="absolute left-0 top-12 hidden group-hover:block w-[700px] bg-white shadow-xl border border-purple-100 rounded-b-xl p-5">

            <div className="grid grid-cols-4 gap-5">
                {womenOptions.map((option) => (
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

export default WomenDropdown;