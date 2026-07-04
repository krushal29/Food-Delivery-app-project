
const HeroSection = () => {
  return (
    <div className='w-full flex justify-center mt-3'>
        <div className='w-[85%] flex justify-between'>
            <div className='w-[50%] my-auto'>
                <h3 className='text-[1.5rem] font-bold'>Enjoy Your Delicious Meal</h3>
                <h1 className='text-6xl font-bold w-2xl pt-3 overflow-y-hidden'>Discover Delicious Healthy Meal That Nourishes You</h1>
                <p className='text-gray-700 pt-4'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis eligendi possimus libero, sequi illum voluptate odio voluptas.</p>
                <button className='bg-red-500 text-white px-8 py-2 mt-3 rounded-[5px] cursor-pointer text-[15px]'>Explore Our Menu</button>
            </div>
            <div className='w-[50%] flex justify-center'>
                <img src="../../../noodles1.png" alt="" />
            </div>
        </div>
    </div>
  )
}

export default HeroSection