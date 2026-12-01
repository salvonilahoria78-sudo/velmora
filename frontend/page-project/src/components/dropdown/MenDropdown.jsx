function MenDropdown() {
    const menOptions = [
        {
            title: "Topwear",
            items: ["T-Shirts", "Casual Shirts", "Formal Shirts", "Polos"]
        },
        {
            title: "Bottomwear",
            items: ["Jeans", "Trousers", "Shorts", "Joggers"]
        },
        {
            title: "Ethnic Wear",
            items: ["Kurtas", "Kurta Sets", "Sherwanis", "Nehru Jackets"]
        },
        {
            title: "Footwear",
            items: ["Casual Shoes", "Sneakers", "Sandals", "Formal Shoes"]
        }
    ];

    return (
        <div className="absolute left-0 top-12 hidden group-hover:block w-[700px] bg-white shadow-xl border border-purple-100 rounded-b-xl p-5">

            <div className="grid grid-cols-4 gap-5">
                {menOptions.map((option) => (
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

export default MenDropdown;