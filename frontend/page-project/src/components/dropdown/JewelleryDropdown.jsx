function JewelleryDropdown() {
    const jewelleryOptions = [
        {
            title: "Earrings",
            items: ["Stud Earrings", "Hoop Earrings", "Jhumkas", "Drop Earrings"]
        },
        {
            title: "Necklaces",
            items: ["Pendant Sets", "Choker Sets", "Gold Plated", "Pearl Necklaces"]
        },
        {
            title: "Traditional Jewellery",
            items: ["Bangles", "Maang Tikka", "Nose Pins", "Anklets"]
        },
        {
            title: "Jewellery Sets",
            items: ["Bridal Sets", "Party Wear Sets", "American Diamond", "Kundan Sets"]
        }
    ];

    return (
        <div className="absolute left-0 top-12 hidden group-hover:block w-[700px] bg-white shadow-xl border border-purple-100 rounded-b-xl p-5">

            <div className="grid grid-cols-4 gap-5">
                {jewelleryOptions.map((option) => (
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

export default JewelleryDropdown;