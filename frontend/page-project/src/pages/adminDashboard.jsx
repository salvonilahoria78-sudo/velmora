
import { useEffect, useState } from "react";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminHeader from "../components/admin/AdminHeader";
import AdminFooter from "../components/admin/AdminFooter";

import CategoriesPage from "./admin/admincategory/page";
import AddCategory from "./admin/admincategory/addcategory";

import AdminFAQ from "./admin/adminfaq/page";
import AddFAQ from "./admin/adminfaq/addfaq";

import ProductsPage from "./admin/adminproduct/page";
import AddProduct from "./admin/adminproduct/addproduct";
import PolicyList from "./admin/AdminPolicy/policylist";
import DashboardOverview from "../components/admin/DashboardOverview";
import AdminSettings from "../components/admin/AdminSettings";
import AdminOrders from "./admin/adminorder/page";
import AdminCustomers from "./admin/admincustomer/page";

import PolicyList from "./admin/AdminPolicy/policylist";

import DiscountPage from "./admin/admindiscount/page";
import AddDiscount from "./admin/admindiscount/adddiscount";

import menuItems from "../components/admin/adminMenuItems";
import CouponPage from "./admin/admincoupon/page";
import AddCoupon from "./admin/admincoupon/addcoupon";
import ComboPage from "./admin/admincombo/page";
import AdminCombos from "./admin/admincombo/AdminCombos";


import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";




function AdminDashboard() {

    const navigate = useNavigate();
    const location = useLocation();
    const api = import.meta.env.VITE_API_URL;
    const [activePage, setActivePage] = useState("Dashboard");

    const [editingCategory, setEditingCategory] = useState(null);
    const [editingFAQ, setEditingFAQ] = useState(null);
    const [editingProduct, setEditingProduct] = useState(null);
    const [editingPolicy, setEditingPolicy] = useState(null);
    const [editingDiscount, setEditingDiscount] = useState(null);

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);

    // Location se admin page aur editing data lena
    useEffect(() => {
        const state = location.state;

        if (state?.activePage) {
            setActivePage(state.activePage);
        }

        if (state?.editingCategory) {
            setEditingCategory(state.editingCategory);
        }

        if (state?.activePage === "Categories") {
            setEditingCategory(null);
        }

        if (state?.editingFAQ) {
            setEditingFAQ(state.editingFAQ);
        }

        if (
            state?.activePage === "AddFAQ" &&
            !state?.editingFAQ
        ) {
            setEditingFAQ(null);
        }

        if (state?.activePage === "FAQs") {
            setEditingFAQ(null);
        }

        if (state?.editingProduct) {
            setEditingProduct(state.editingProduct);
        }

        if (
            state?.activePage === "AddProduct" &&
            !state?.editingProduct
        ) {
            setEditingProduct(null);
        }

        if (state?.activePage === "Products") {
            setEditingProduct(null);
        }

        if (state?.editingDiscount) {
            setEditingDiscount(state.editingDiscount);
        }

        if (
            state?.activePage === "AddDiscount" &&
            !state?.editingDiscount
        ) {
            setEditingDiscount(null);
        }

        if (state?.activePage === "Discounts") {
            setEditingDiscount(null);
        }

        if (state) {
            navigate("/admin-dashboard", {
                replace: true,
                state: null,
            });
        }
    }, [location, navigate]);

    // API se list ka data nikalna
    const getList = (data, key) =>
        Array.isArray(data)
            ? data
            : Array.isArray(data?.[key])
                ? data[key]
                : [];

    // Categories fetch karna
    const fetchCategories = async () => {
        try {
            const { data } = await axios.get(`${api}/api/categories`);
            setCategories(getList(data, "categories"));
        } catch (error) {
            console.error("Failed to fetch categories:", error);
            toast.error("Failed to load categories.");
        }
    };

    // Products fetch karna
    const fetchProducts = async () => {
        try {
            const { data } = await axios.get(`${api}/api/products`);

            setProducts(getList(data, "products"));
        } catch (error) {
            console.error("Failed to fetch products:", error);
            toast.error("Failed to load products.");
        }
    };

    useEffect(() => {
        fetchCategories();
        fetchProducts();
    }, []);

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("adminToken");
        localStorage.removeItem("admin");
        localStorage.removeItem("loggedInUser");

        window.dispatchEvent(new Event("authChange"));

        navigate("/home");
    };

    // Active page ke according content show karna
    const renderContent = () => {
        if (activePage === "Dashboard") {
            return (
                <DashboardOverview
                    products={products}
                    categories={categories}
                    setActivePage={setActivePage}
                />
            );
        }

        // Categories
        if (activePage === "Categories") {
            return <CategoriesPage />;
        }

        if (activePage === "AddCategory") {
            return (
                <AddCategory
                    editingCategory={editingCategory}
                    onCancelEdit={() => {
                        setEditingCategory(null);
                        setActivePage("Categories");
                    }}
                />
            );
        }

        // FAQs
        if (activePage === "FAQs") {
            return <AdminFAQ />;
        }

        if (activePage === "AddFAQ") {
            return (
                <AddFAQ
                    editingFAQ={editingFAQ}
                    onCancelEdit={() => {
                        setEditingFAQ(null);
                        setActivePage("FAQs");
                    }}
                />
            );
        }

        // Policies
        if (activePage === "ReturnPolicy") {
            return <PolicyList policyType="return" />;
        }

        if (activePage === "ExchangePolicy") {
            return <PolicyList policyType="exchange" />;
        }

        if (activePage === "PrivacyPolicy") {
            return <PolicyList policyType="privacy" />;
        }

        if (activePage === "ShippingPolicy") {
            return <PolicyList policyType="shipping" />;
        }
        // Coupons
        if (activePage === "Coupons") {
            return <CouponPage />;
        }

        if (activePage === "AddCoupon") {
            return <AddCoupon />;
        }

        // Products
        if (activePage === "Products") {
            return (
                <ProductsPage
                    onAddProduct={() => {
                        setEditingProduct(null);
                        setActivePage("AddProduct");
                    }}
                    onEditProduct={(product) => {
                        setEditingProduct(product);
                        setActivePage("AddProduct");
                    }}
                />
            );
        }

        if (activePage === "AddProduct") {
            return (
                <AddProduct
                    editingProduct={editingProduct}
                    categories={categories}
                    onCancelEdit={() => {
                        setEditingProduct(null);
                        setActivePage("Products");
                        fetchProducts();
                    }}
                />
            );
        }

        // Discounts
        if (activePage === "Discounts") {
            return (
                <DiscountPage
                    onAddDiscount={() => {
                        setEditingDiscount(null);
                        setActivePage("AddDiscount");
                    }}
                    onEditDiscount={(discount) => {
                        setEditingDiscount(discount);
                        setActivePage("AddDiscount");
                    }}
                />
            );
        }

        if (activePage === "AddDiscount") {
            return (
                <AddDiscount
                    editingDiscount={editingDiscount}
                    onCancelEdit={() => {
                        setEditingDiscount(null);
                        setActivePage("Discounts");
                    }}
                />
            );
        }
        // Combos
        if (activePage === "Combos") {
            return (
                <ComboPage
                    onAddCombo={() => setActivePage("AddCombo")}
                />
            );
        }

        if (activePage === "AddCombo") {
            return (
                <AdminCombos
                    onCancel={() => setActivePage("Combos")}
                    onSuccess={() => setActivePage("Combos")}
                />
            );
        }

        // Orders
        if (activePage === "Orders") {
            return <AdminOrders />;
        }

        // Customers
        if (activePage === "Customers") {
            return <AdminCustomers />;
        }

        // Settings
        if (activePage === "Settings") {
            return <AdminSettings />;
        }

        return <AdminSettings />;
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />
            )}

            <AdminSidebar
                activePage={activePage}
                setActivePage={setActivePage}
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
                menuItems={menuItems}
                handleLogout={handleLogout}
            />

            <div className="min-h-screen lg:pl-64">
                <AdminHeader
                    activePage={activePage}
                    setSidebarOpen={setSidebarOpen}
                    navigate={navigate}
                />

                <main className="p-6">
                    {activePage === "Dashboard" && (
                        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <p className="text-sm text-slate-500">
                                    Admin Panel
                                </p>

                                <h2 className="mt-1 text-2xl font-extrabold text-slate-800">
                                    Welcome to Velmora 👋
                                </h2>
                            </div>

                            <div className="flex items-center gap-2 rounded-xl border border-green-100 bg-green-50 px-4 py-2.5">
                                <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

                                <span className="text-sm font-semibold text-green-700">
                                    Store Overview
                                </span>
                            </div>
                        </div>
                    )}

                    {renderContent()}
                </main>

                <AdminFooter />
            </div>
        </div>
    );
}

export default AdminDashboard;

