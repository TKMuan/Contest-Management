import  Laptop from "../assets/laptop.jpg"
export const Analytics = () => {
    return (
        <div className='w-full bg-sky-100 py-16 px-4'>
            <div className='max-w-[1240px] mx-auto grid md:grid-cols-2'>
                <img src={Laptop} alt='/' className="w-[500px] mx-auto my-4"></img>
                <div className="flex flex-col justify-center mx-4">
                    <p className="text-2xl text-bold text-stone-800/80">CONTEST DASHBOARD</p>
                    <h1 className="text-4xl py-2 text-stone-900/80">Manage Contest Events Centrally</h1>
                    <p className="text-xl">
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quod tempora exercitationem soluta, officia cum molestiae fuga libero, officiis error praesentium nemo. Quidem doloremque veritatis possimus minima rem magni, id nobis.
                    </p>
                </div>
            </div>
        </div>
    )
}