import { useRef } from 'react';
import { toast } from 'react-hot-toast';

const Newsletter = () => {

    const newLetterRef = useRef();

    const sendNewsLetterEmail = async (e) => {
        e.preventDefault();
        const newsletterData = new FormData();
        newsletterData.append("email", newLetterRef.current.value);
        const response = await fetch("http://localhost:8080/api/public/home/newsletter", { method: "POST", body: newsletterData });
        const { success, message } = await response.json();
        if (success) {
            newLetterRef.current.value = "";
            toast.success(message)
        } else {
            toast.error(message)
        }
    }

    return (
        <div className="flex flex-col items-center justify-center text-center space-y-4 my-16 px-4 md:px-0">
            <h1 className="text-2xl md:text-5xl text-green-600">
                Never Miss a Deal!
            </h1>
            <p className="text-gray-500/70 md:text-lg max-w-xl">
                Subscribe to get the latest offers, new arrivals, and exclusive discounts.
            </p>

            <form
                onSubmit={sendNewsLetterEmail}
                className="flex w-full max-w-2xl h-12 md:h-14 shadow-sm rounded-md overflow-hidden border border-green-200"
            >
                <input
                    type="email"
                    name="newsletter"
                    placeholder="Enter your email id"
                    ref={newLetterRef}
                    required
                    className="flex-1 px-4 text-gray-700 outline-none placeholder-gray-400 bg-white"
                />
                <button
                    type="submit"
                    className="bg-green-500 hover:bg-green-800 hover:text-white transition-all text-black font-medium px-6 md:px-12 flex items-center justify-center"
                >
                    Subscribe
                </button>
            </form>
        </div>

    )
}

export default Newsletter;