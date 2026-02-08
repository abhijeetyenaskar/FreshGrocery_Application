import { motion } from 'framer-motion';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { FaLock } from 'react-icons/fa6';
import { FormButton, InputElements } from '../../components/FormsComponents';
import usePasswordChange from '../../hooks/auth/usePasswordChange';

const Settings = () => {
    const [wait, setWait] = useState(false);
    const mutation = usePasswordChange(setWait)
    const [password, setPassword] = useState({ newpassword: "", repassword: "" })

    const passwordChangeHandler = (e) => {
        setPassword((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }
    
    return (
        <div>
            <motion.h1 initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1.2 }} className="text-xl px-4 uppercase tracking-widest text-left mb-1 text-green-500 rounded-full animate-tracking-in-expand">
                Settings
            </motion.h1>
            <div className="grid grid-cols-2 gap-7">
                <div className="py-4 px-4">
                    <h3 className='text-left pb-2 border-b border-gray-700 text-green-600 dark:text-green-400 uppercase tracking-widest'>Reset Password</h3>
                    <form
                        onSubmit={async (e) => {
                            e.preventDefault();
                            setWait(true)
                            await mutation.mutateAsync(password)
                            setPassword({ newpassword: "", repassword: "" })
                        }}
                        className={`flex flex-col items-center justify-center w-full`}
                    >
                        <InputElements details={{ icon: <FaLock className="text-green-500" />, type: "password", placeholder: "New Password", name: "newpassword", value: password.newpassword, changeHandler: passwordChangeHandler }} />
                        <InputElements details={{ icon: <FaLock className="text-green-500" />, type: "password", placeholder: "Re-Password", name: "repassword", value: password.repassword, changeHandler: passwordChangeHandler }} />
                        <FormButton info={{ wait, label: "Reset Password" }} />
                    </form>
                </div>
                <div className="py-4 px-4">
                    <h3 className='text-left uppercase tracking-widest pb-2 border-b border-gray-700 text-green-600 dark:text-green-400 mb-2'>24 x 7 Support</h3>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        toast.success("Upcoming Feature..")
                    }}>
                        <textarea name="query" id="" cols="30" rows="5" className='placeholder:text-gray-500 border border-gray-700 p-2 w-full text-gray-300 rounded-lg ' placeholder='Anything from which we can help to solve your Problems...'></textarea>
                        <FormButton info={{ wait, label: "Send Query" }} />
                    </form>

                </div>
            </div>

        </div>
    )
}

export default Settings