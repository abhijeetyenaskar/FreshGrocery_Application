import { motion } from "framer-motion";
import { Bell, Lock, LockIcon, Save, Store, User } from "lucide-react";
import { useState } from "react";
import usePasswordChange from "../../hooks/auth/usePasswordChange";
import toast from "react-hot-toast";

const SellerSetting = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [store, setStore] = useState({
    storeName: "",
    address: "",
  });


  const [password, setPassword] = useState({
    new: "",
    confirm: "",
  });
  const [wait, setWait] = useState(false);
  const mutation = usePasswordChange(setWait)

  const [notifications, setNotifications] = useState(true);

  const handleProfileChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleStoreChange = (e) =>
    setStore({ ...store, [e.target.name]: e.target.value });

  const handlePasswordChange = (e) =>
    setPassword({ ...password, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setWait(true)
    await mutation.mutateAsync({ newpassword: password.new, repassword: password.confirm })
    setPassword({ new: "", confirm: "" })
  };

  return (
    <div
    >
      <div className="flex items-center gap-3">
        <motion.h1 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="text-xl px-4 mb-2 uppercase tracking-widest text-left text-green-500 rounded-full animate-tracking-in-expand">
          Settings                            </motion.h1>

      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">

        <div className="">
          <div
            className="p-2 mb-2 px-5 border-2 border-green-300 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-950 transition"
          >
            <h3 className="flex items-center gap-2 text-lg  text-green-500 mb-3 tracking-widest uppercase">
              <User className="w-5 h-5 text-green-500 " /> Profile Information
            </h3>
            <div className="text-black dark:text-green-200 grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
                placeholder="Full Name"
                className="px-3 py-2 border border-green-200 dark:border-green-500/40 rounded-lg text-xs lg:text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
                placeholder="Email"
                className="px-3 py-2 border border-green-200 dark:border-green-500/40 rounded-lg text-xs lg:text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              <input
                type="text"
                name="phone"
                value={profile.phone}
                onChange={handleProfileChange}
                placeholder="Phone Number"
                className="px-3 py-2 border border-green-200 dark:border-green-500/40 rounded-lg text-xs lg:text-sm focus:outline-none focus:ring-2 focus:ring-green-300 sm:col-span-2"
              />
            </div>
            <button
              onClick={() => {
                toast.success("Upcoming Feature..")
              }}
              className="w-full sm:w-auto border-2 border-green-500 mt-3 text-gray-600 dark:text-white text-xs lg:text-sm flex items-center px-8 py-2 rounded-lg shadow-md dark:hover:bg-gray-900 cursor-pointer hover:bg-green-100 transition"
            >
              <Save className="inline-block mr-2 w-4 h-4" />
              Edit Profile
            </button>
          </div>

          <div
            className="p-2 mb-2 px-5 border-2 border-green-300 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-950 transition "
          >
            <h3 className="flex items-center gap-2 text-lg  text-green-500 mb-3 tracking-widest uppercase">
              <Store className="w-5 h-5 text-green-500 " /> Store Information
            </h3>
            <div className="space-y-3 text-black dark:text-green-200">
              <input
                type="text"
                name="storeName"
                value={store.storeName}
                onChange={handleStoreChange}
                placeholder="Store Name"
                className="w-full px-3 py-2 border border-green-200 dark:border-green-500/40 text-xs lg:text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              <textarea
                name="address"
                value={store.address}
                onChange={handleStoreChange}
                placeholder="Store Address"
                rows="2"
                className="w-full px-3 py-2 border text-xs lg:text-sm border-green-200 dark:border-green-500/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-300"
              ></textarea>
            </div>
            <button
              onClick={() => {
                toast.success("Upcoming Feature..")
              }}
              className="w-full sm:w-auto border-2 border-green-500 mt-3 text-gray-600 dark:text-white text-xs lg:text-sm flex items-center px-8 py-2 rounded-lg shadow-md dark:hover:bg-gray-900 cursor-pointer hover:bg-green-100 transition"
            >
              <Save className="inline-block mr-2 w-4 h-4" />
              Edit Info
            </button>
          </div>

        </div>


        <div className="flex flex-col">

          <div
            className="p-2 mb-2 px-5 border-2 border-green-300 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-950 transition "
          >
            <h3 className="flex items-center gap-2 text-lg  tracking-widest uppercase text-green-500 mb-3">
              <Lock className="w-5 h-5 text-green-500 " /> Change Password
            </h3>
            <div className="flex flex-col gap-4 text-black dark:text-green-200">
              <input
                type="password"
                name="new"
                value={password.new}
                onChange={handlePasswordChange}
                placeholder="New Password"
                className="px-3 py-2 border border-green-200 dark:border-green-500/40 rounded-lg  text-xs lg:text-sm focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              <input
                type="password"
                name="confirm"
                value={password.confirm}
                onChange={handlePasswordChange}
                placeholder="Confirm New Password"
                className="px-3 py-2 border border-green-200 dark:border-green-500/40 rounded-lg text-xs lg:text-sm focus:outline-none focus:ring-2 focus:ring-green-300 sm:col-span-2"
              />
            </div>
            <button
              onClick={handleSave}
              disabled={wait}
              className={`w-full sm:w-auto border-2 ${wait ? "border-red-500 cursor-not-allowed" : "border-green-500 cursor-pointer"} mt-3 text-gray-600 dark:text-white text-xs lg:text-sm flex items-center px-8 py-2 rounded-lg font-semibold shadow-md dark:hover:bg-gray-900 cursor-pointer hover:bg-green-100 transition`}
            >
              <LockIcon className="inline-block mr-2 w-5 h-5" />
              Change
            </button>
          </div>
          <div
            className="p-2 mb-2 px-5 border-2 border-green-300 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-950 transition flex items-center justify-between"
          >
            <span className="flex items-center gap-2  tracking-widest uppercase text-green-500 font-semibold">
              <Bell className="w-5 h-5 text-green-500" /> Enable Notifications
            </span>
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
              className="h-5 w-5 accent-green-600 cursor-pointer"
            />
          </div>
        </div>

      </div>

    </div>
  );
};

export default SellerSetting;
