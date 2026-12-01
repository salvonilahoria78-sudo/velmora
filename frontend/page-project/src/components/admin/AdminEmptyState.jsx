function AdminEmptyState({ Icon, title, description }) {
return ( <div className="flex flex-col items-center justify-center px-5 py-12 text-center"> <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-50 text-purple-500"> <Icon size={28} /> </div>

        <h3 className="mt-4 text-lg font-bold text-slate-800">
            {title}
        </h3>

        <p className="mt-2 max-w-md text-sm text-slate-500">
            {description}
        </p>
    </div>
);


}

export default AdminEmptyState;
