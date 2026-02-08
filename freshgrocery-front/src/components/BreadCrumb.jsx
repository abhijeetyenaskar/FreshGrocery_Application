import { Link, useLocation } from "react-router-dom";
import { capitalize } from "./CommonComponents";

export default function Breadcrumb() {
  const location = useLocation();

  const pathnames = location.pathname.split("/").filter((x) => x);

  return (
    <div className="flex flex-wrap justify-start items-center space-x-2 text-sm lg:text-lg font-medium text-gray-600 dark:text-gray-300">
      {/* Home Button */}
      <Link to="/" aria-label="Home" className="hover:opacity-80 transition">
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-gray-500 dark:text-gray-300"
        >
          <path
            d="M16 7.609c.352 0 .69.122.96.343l.111.1 6.25 6.25v.001a1.5 1.5 0 0 1 .445 1.071v7.5a.89.89 0 0 1-.891.891H9.125a.89.89 0 0 1-.89-.89v-7.5l.006-.149a1.5 1.5 0 0 1 .337-.813l.1-.11 6.25-6.25c.285-.285.67-.444 1.072-.444Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth=".094"
          />
        </svg>
      </Link>

      {/* Breadcrumb segments */}
      {pathnames.map((name, index) => {
        const routeTo = "/" + pathnames.slice(0, index + 1).join("/");
        const isLast = index === pathnames.length - 1;

        return (
          <div key={name} className="flex items-center space-x-2">
            {/* Arrow */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-gray-400 dark:text-gray-500"
            >
              <path
                d="m14.413 10.663-6.25 6.25a.939.939 0 1 1-1.328-1.328L12.42 10 6.836 4.413a.939.939 0 1 1 1.328-1.328l6.25 6.25a.94.94 0 0 1-.001 1.328"
                fill="currentColor"
              />
            </svg>

            {/* Breadcrumb link or current label */}
            {isLast ? (
              <span className="text-green-600 dark:text-green-400">
                {capitalize(name)}
              </span>
            ) : (
              <Link
                to={routeTo}
                className="hover:text-green-600 dark:hover:text-green-400 transition"
              >
                {capitalize(name)}
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}
