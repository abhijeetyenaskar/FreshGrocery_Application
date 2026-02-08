import { Outlet } from "react-router-dom";
import { UserProvider } from "../../context/user/UserContext";
export default function UserLayout() {

  return (
    <UserProvider>
      <main className="select-none fixed top-0 right-0 bottom-0 left-0 overflow-y-auto bg-gray-50 dark:bg-gray-950 px-8 py-4 pt-24">
        <Outlet />
      </main>
    </UserProvider>
  );
}
