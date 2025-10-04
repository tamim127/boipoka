import React from 'react';
import BookImg from '../../assets/books.jpg'

const Banner = () => {
    return (
        <div className='grid grid-cols-1  lg:grid-cols-2 md:grid-cols-2  justify-center gap-3 items-center mt-[190px] md:mt-0 my-[50px] rounded-2xl bg-[rgb(229,252,253)]  mx-2'>
            <div className=' text-center md:text-left lg:text-left space-y-3 mx-auto lg:pl-[100px] md:pl-[100px] pt-5 md:pt-0 px-3'>
                <h1 className='playfair-display  font-bold text-[36px] md:text-[56px]'>Books to freshen up your Bookshelf</h1>
                <button className='btn bg-[#23BE0A] text-white rounded-xl text-[18px] '>View The List</button>
            </div>
            <div className='py-[80px] mx-auto pr-0 lg:pr-[100px] md:pr-[100px]'>
                <img className='w-[320px] h-[380px] rounded-2xl' src={BookImg} alt="" />
            </div>
        </div>
    );
};

export default Banner;