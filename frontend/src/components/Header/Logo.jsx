import LOGO from "../../assets/logo.svg";

const Logo = () => {
  return (
    <a href="#home" className="cursor-pointer">
      <img src={LOGO} alt="logo da marca" className="h-10 w-auto" />
    </a>
  );
};

export default Logo;
