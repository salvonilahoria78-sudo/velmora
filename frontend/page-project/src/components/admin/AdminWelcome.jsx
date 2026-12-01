function AdminWelcome() {
return ( <div className="mb-7 flex flex-wrap items-center justify-between gap-4"> <div> <p className="text-sm text-slate-500">
Admin Panel </p>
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
);


}

export default AdminWelcome;
