import { Menu, User } from "lucide-react";

const UserMenu = ({ user }) => {
  return (
    <div className="shadow-primary-300 border-primary-200 flex items-center gap-2 rounded-full border px-4 py-2 shadow-md">
      <button
        aria-label="Abrir menu"
        className="hover:text-primary-600 transition"
      >
        <Menu className="text-primary-500 h-6 w-6" />
      </button>

      <div className="bg-primary-500 flex h-8 w-8 items-center justify-center rounded-full">
        <User className="h-5 w-5 text-white" />
      </div>

      {user?.name ? (
        <p className="font-semibold text-slate-700">{user.name}</p>
      ) : (
        <button className="text-primary-500 hover:text-primary-600 font-semibold transition">
          Entrar
        </button>
      )}
    </div>
  );
};

export default UserMenu;
