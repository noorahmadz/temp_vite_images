import { useGlobalContext } from "./contex";
import { BsFillSunFill, BsFillMoonFill } from "react-icons/bs";

const ThemeTogle = () => {
  const { isDarkThem, tooglDarkThem } = useGlobalContext();
  return (
    <section className="toggle-container">
      <button className="dark-toggle" onClick={tooglDarkThem}>
        {isDarkThem ? (
          <BsFillSunFill className="toggle-icon" />
        ) : (
          <BsFillMoonFill className="toggle-icon" />
        )}
      </button>
    </section>
  );
};

export default ThemeTogle;
