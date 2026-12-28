export const Newsletter = () => {
    return (
    <div className='w-full py-16 px-4'>
        <div className="max-w-[1240px] mx-auto grid lg:grid-cols-3">
            <div className="p-2 lg: col-span-2">
                <h1 className="md: text-4xl sm:text-3xl text-2xl font-bold py-2">Want to know more about the product?</h1>
                <p className="md: text-3xl sm:text-2xl text-1xl  py-2">Signup to our newsletter to get updates</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-between w-full">
                <input className="p-3 flex w-full rounded text-black" type='email' placeholder="Enter Email" />
                <button className="bg-sky-400/20 rounded-md font-medium w-[200px] ml-4 my-6 px-6 py-3">Notify Me</button>
            </div>
        </div>
    </div>
    )
}