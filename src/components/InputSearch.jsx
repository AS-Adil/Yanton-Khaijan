"use client"
import React from 'react';
const InputSearch = () => {

    // const handleSubmit =()=>{
    //     e.preventDefault()
    // }

    return (
        <div>
            {/* <form onSubmit={handleSubmit}> */}
            <form >
                <input type="text" placeholder='Search' className='px-6 py-2.5 border border-yellow-500 rounded-l-2xl active:outline-0 outline-0' />
                <button className='px-4 py-2.5 bg-yellow-500 border-1 cursor-pointer border-yellow-500 text-black rounded-r-2xl '>Search</button>
            </form>
        </div>
    );
};

export default InputSearch;