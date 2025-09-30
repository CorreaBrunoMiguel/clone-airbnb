import Logo from "./Logo";
import SearchBar from "./SearchBar";
import UserMenu from "./UserMenu";

const Header = () => {
  const user = { name: "Bruno Miguel Corrêa" };
  return (
    <nav className="shadow-primary-100 shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-3">
        <Logo />
        <SearchBar />
        <UserMenu user={user} />
      </div>
    </nav>
  );
};

export default Header;
