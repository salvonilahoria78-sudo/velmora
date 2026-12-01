function KidsDropdown() {
    const kidsOptions = [
        {
            title: "Boys Clothing",
            items: ["T-Shirts", "Shirts", "Jeans", "Shorts"]
        },
        {
            title: "Girls Clothing",
            items: ["Dresses", "Tops", "Skirts", "Leggings"]
        },
        {
            title: "Footwear",
            items: ["School Shoes", "Sneakers", "Sandals", "Slippers"]
        },
        {
            title: "Accessories",
            items: ["School Bags", "Caps", "Watches", "Hair Accessories"]
        }
    ];

    return (
        <div className="absolute left-0 top-12 hidden group-hover:block w-[700px] bg-white shadow-xl border border-purple-100 rounded-b-xl p-5">

            <div className="grid grid-cols-4 gap-5">
                {kidsOptions.map((option) => (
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

export default KidsDropdown;