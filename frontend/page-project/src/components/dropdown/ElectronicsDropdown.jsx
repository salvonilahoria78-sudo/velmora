function ElectronicsDropdown() {
    const electronicsOptions = [
        {
            title: "Mobiles",
            items: ["Smartphones", "Mobile Covers", "Chargers", "Screen Guards"]
        },
        {
            title: "Computers",
            items: ["Laptops", "Keyboards", "Mouse", "Monitors"]
        },
        {
            title: "Audio",
            items: ["Headphones", "Earbuds", "Speakers", "Microphones"]
        },
        {
            title: "Accessories",
            items: ["Power Banks", "USB Cables", "Smart Devices", "Adapters"]
        }
    ];

    return (
        <div className="absolute left-0 top-12 hidden group-hover:block w-[700px] bg-white shadow-xl border border-purple-100 rounded-b-xl p-5">

            <div className="grid grid-cols-4 gap-5">
                {electronicsOptions.map((option) => (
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

export default ElectronicsDropdown;