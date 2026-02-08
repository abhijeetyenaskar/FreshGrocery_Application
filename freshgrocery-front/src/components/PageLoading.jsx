import { Leaf } from 'lucide-react'

const PageLoading = ({ title, subtitle = "It'll take some time. Please wait!!" }) => {
    return (
        <div
            role="status"
            aria-busy="true"
            className="fixed top-0 right-0 left-0 bottom-0 inset-0 z-50 flex flex-col items-center justify-center bg-white/80 dark:bg-gray-950 rounded-lg overflow-hidden backdrop-blur-sm py-7"
        >
            <div className="relative">
                <div className="h-16 w-16 rounded-full border-4 border-green-200 border-t-green-500 animate-spin" />
                <div className="text-green-500 absolute inset-0 flex items-center justify-center">
                    <Leaf />
                </div>
            </div>

            <h3 className="mt-6 text-4xl font-semibold text-green-500 animate-pulse">
                {title}
            </h3>

            <p className="mt-2 text-lg text-gray-700 dark:text-gray-200">
                {subtitle}
            </p>

            <div className="mt-4 flex space-x-2">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-bounce [animation-delay:-0.3s]" />
                <span className="h-2 w-2 rounded-full bg-green-500 animate-bounce [animation-delay:-0.15s]" />
                <span className="h-2 w-2 rounded-full bg-green-500 animate-bounce" />
            </div>
        </div>
    )
}

export default PageLoading