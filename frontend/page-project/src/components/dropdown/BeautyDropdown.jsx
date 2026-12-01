function BeautyDropdown() {
    const beautyOptions = [
        {
            title: "Makeup",
            items: ["Lipstick", "Foundation", "Mascara", "Kajal"]
        },
        {
            title: "Skincare",
            items: ["Face Wash", "Moisturizer", "Sunscreen", "Face Serum"]
        },
        {
            title: "Haircare",
            items: ["Shampoo", "Conditioner", "Hair Oil", "Hair Mask"]
        },
        {
            title: "Fragrances",
            items: ["Perfumes", "Body Mist", "Deodorants", "Body Spray"]
        }
    ];

    return (
        <div className="absolute left-0 top-12 hidden group-hover:block w-[700px] bg-white shadow-xl border border-purple-100 rounded-b-xl p-5">

            <div className="grid grid-cols-4 gap-5">
                {beautyOptions.map((option) => (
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

export default BeautyDropdown;