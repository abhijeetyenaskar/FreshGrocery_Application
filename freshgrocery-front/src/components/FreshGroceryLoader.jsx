import {
  Apple,
  Carrot,
  Leaf,
  ShoppingBasket,
  Truck,
} from "lucide-react";

export default function FreshGroceryLoader({
  title = "Preparing Your Fresh Orders",
  subtitle = "Handpicking farm-fresh items for you",
  showProgress = true,
}) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-green-100 dark:bg-gray-950 overflow-hidden">

      <div className="absolute inset-0  pointer-events-none">
        <Apple className="floating-icon text-red-800 dark:text-red-500  left-[15%] top-[20%]" />
        <Carrot className="floating-icon text-orange-800 dark:text-orange-500 right-[18%] top-[25%]" />
        <Leaf className="floating-icon text-green-800 dark:text-green-500 left-[22%] bottom-[25%]" />
        <ShoppingBasket className="floating-icon text-gray-800 dark:text-gray-500 right-[20%] bottom-[22%]" />
      </div>

      <div className="relative flex flex-col items-center text-center">

        <div className="relative mb-6">
          <div className="animate-spin rounded-full border-4 border-white  border-t-gray-950 h-28 w-28"></div>
          <ShoppingBasket className="absolute inset-0 m-auto h-10 w-10 text-green-800" />
        </div>

        <h2 className=" text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-green-900 dark:text-green-400 animate-tracking-in-expand">
          {title}
        </h2>

        <p className="mt-2 text-green-900 dark:text-gray-300 text-sm md:text-lg">
          {subtitle}
        </p>

        {showProgress && (
          <div className="mt-6 w-64">
            <div className="h-1 rounded-full bg-green-200 overflow-hidden">
              <div className="h-full bg-yellow-950 dark:bg-yellow-600 animate-loading-bar"></div>
            </div>
            <p className="mt-2 text-sm text-gray-900 dark:text-gray-400">
              Almost there…
            </p>
          </div>
        )}

        <div className="mt-10 flex items-center gap-3 text-red-900 dark:text-red-400 animate-bounce">
          <Truck className="h-6 w-6" />
          <span className="font-medium">Delivering freshness</span>
        </div>
      </div>
    </div>
  );
}

