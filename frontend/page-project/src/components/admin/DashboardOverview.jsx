import {
FaTachometerAlt,
FaBox,
FaShoppingCart,
FaTags,
FaRupeeSign,
FaPlus,
} from "react-icons/fa";

function DashboardOverview({ products, categories, setActivePage }) {
const stats = [
{
title: "Total Revenue",
value: "₹0",
icon: FaRupeeSign,
color: "bg-violet-100 text-violet-600",
note: "No sales yet"
},
{
title: "Total Orders",
value: "0",
icon: FaShoppingCart,
color: "bg-blue-100 text-blue-600",
note: "No orders yet"
},
{
title: "Total Products",
value: String(products.length),
icon: FaBox,
color: "bg-emerald-100 text-emerald-600",
note: products.length ? "Products added" : "No products yet"
},
{
title: "Total Categories",
value: String(categories.length),
icon: FaTags,
color: "bg-orange-100 text-orange-600",
note: categories.length ? "Categories added" : "No categories yet"
}
];

return (
    <div className="space-y-7">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map(({ title, value, icon: Icon, color, note }) => (
                <article
                    key={title}
                    className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-500">
                                {title}
                            </p>

                            <p className="mt-2 text-3xl font-extrabold text-slate-800">
                                {value}
                            </p>
                        </div>

                        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${color}`}>
                            <Icon size={23} />
                        </div>
                    </div>

                    <p className="mt-4 text-xs text-slate-500">
                        {note}
                    </p>
                </article>
            ))}
        </div>

        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-bold text-slate-800">
                        Quick Overview
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Your store at a glance.
                    </p>
                </div>

                <FaTachometerAlt
                    size={24}
                    className="text-purple-500"
                />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <button
                    onClick={() => setActivePage("Categories")}
                    className="flex items-center justify-between rounded-xl border border-purple-100 bg-purple-50/50 p-5 text-left transition hover:border-purple-300"
                >
                    <div className="flex items-center gap-3">
                        <FaTags size={22} className="text-purple-600" />

                        <div >
                            <p className="font-bold text-slate-800 ">
                                Manage Categories
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                {categories.length} categories
                            </p>
                        </div>
                    </div>

                    <FaPlus size={19} className="text-purple-600 cursor-pointer" />
                </button>

                <button
                    onClick={() => setActivePage("Products")}
                    className="flex items-center justify-between rounded-xl border border-purple-100 bg-purple-50/50 p-5 text-left transition hover:border-purple-300"
                >
                    <div className="flex items-center gap-3">
                        <FaBox size={22} className="text-purple-600" />

                        <div>
                            <p className="font-bold text-slate-800">
                                Manage Products
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                                {products.length} products
                            </p>
                        </div>
                    </div>

                    <FaPlus size={19} className="text-purple-600 cursor-pointer" />
                </button>
            </div>
        </div>
    </div>
);


}

export default DashboardOverview;
