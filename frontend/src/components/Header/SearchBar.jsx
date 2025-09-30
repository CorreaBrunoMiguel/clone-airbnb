import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <div className="shadow-primary-300 border-primary-200 flex items-center gap-8 rounded-full border px-4 py-2 shadow-md">
      <button className="hover:text-primary-600 transition">
        Qualquer Lugar
      </button>
      <button className="hover:text-primary-600 transition">
        Qualquer Semana
      </button>
      <button className="hover:text-primary-600 transition">Hóspede?</button>
      <button
        aria-label="Buscar"
        className="bg-primary-500 hover:bg-primary-600 flex h-8 w-8 items-center justify-center rounded-full transition"
      >
        <Search className="h-4 w-4 text-white" />
      </button>
    </div>
  );
};

export default SearchBar;
