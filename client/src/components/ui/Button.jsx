export default function Button({children}){
    return(
        <button
          className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 transition"
    >
      {children}
    </button>
  );
}