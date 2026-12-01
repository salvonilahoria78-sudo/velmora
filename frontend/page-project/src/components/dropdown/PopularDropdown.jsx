function PopularDropdown() {
    const popularOptions = [
        "Fashion & Apparel",
        "Beauty & Cosmetics",
        "Footwear & Sneakers",
        "Electronics",
        "Jewellery",
        "Bags",
        "Watches",
        "Home & Living",
        "Men",
        "Women",
        "Kids",
        "Tech & Accessories"
    ];

    return (
        <div className="absolute left-0 top-12 hidden group-hover:block w-[500px] bg-white border border-purple-100 rounded-xl shadow-xl p-5">

            <h3 className="text-lg font-boldmb-4 text-purple-600">
                Explore Categories
            </h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                {popularOptions.map((option) => (
                    <div
                        key={option}
                        className="p-3 rounded-lg hover:bg-purple-50 cursor-pointer"
                    >
                        {option}
                    </div>
                ))}
            </div>

        </div>
    );
}

export default PopularDropdown;