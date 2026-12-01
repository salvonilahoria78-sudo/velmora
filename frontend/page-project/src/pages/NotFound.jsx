import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#FFF7FA] px-4">

            <div className="text-center max-w-lg">

                <h1 className="text-8xl md:text-9xl font-bold text-[#A65B88]">
                    404
                </h1>

                <h2 className="text-2xl md:text-3xl font-semibold text-[#45263F] mt-4">
                    Oops! Page Not Found
                </h2>

                <p className="text-gray-500 mt-4 leading-7">
                    The page you're looking for doesn't exist
                    or may have been moved.
                    Let's get you back to beauty!
                </p>

                <div className="flex justify-center gap-4 mt-8 flex-wrap">

                    <Link
                        to="/"
                        className="bg-[#A65B88] text-white px-6 py-3 rounded-full hover:bg-[#783B68] transition"
                    >
                        Back to Home
                    </Link>

                    <Link
                        to="/Products"
                        className="border border-[#A65B88] text-[#A65B88] px-6 py-3 rounded-full hover:bg-[#A65B88] hover:text-white transition"
                    >
                        Shop Now
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default NotFound;