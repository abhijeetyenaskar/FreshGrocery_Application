const Download = () => {
    return (
        <div className="mt-16 shadow bg-amber-50 text-sm mx-auto text-center p-8 rounded-xl m-2 w-full">
            <h2 className="text-3xl  text-amber-800">Download <span className='text-5xl text-amber-500'>Fresh Grocery</span> Application</h2>
            <p className="text-gray-800/80 mt-1">Mobile Grocery app for IOS & Android to<br />order your daily required products.</p>
            <div className="flex justify-center items-center gap-4 mt-6">
                <button className="active:scale-95 cursor-pointer transition-all rounded-lg overflow-hidden w-56" type="button">
                    <img src={'/googleplay.png'}
                        alt="googlePlayBtnBlack" />
                </button>
                <button className="active:scale-95 cursor-pointer transition-all rounded-lg overflow-hidden w-56" type="button">
                    <img src={'/appstore.png'}
                        alt="appleStoreBtnBlack" />
                </button>
            </div>
        </div>
    )
}
export default Download
