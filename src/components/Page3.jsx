import React, { useState } from 'react'
import { X } from 'lucide-react';

const Page3 = () => {

    const n=0;
    const [title ,setTitle]= useState('');
    const [details , setDetails]= useState('');
    // useState
    const [note , setNotes] = useState([]);
    const addnotes=(e)=>{
        e.preventDefault();
        if(title.trim() !== '' && details.trim() !== ''){
            const newNote={heading: title, details: details};
            setNotes([...note, newNote]);
            setTitle('');
            setDetails('');
        }
    }

    const del =(e) =>{
        // e.preventDefault();
        // setNotes(note.filter((_, index) => index !== i));
        // setNotes([e.target.value]);
        const co = [...note];
        co.splice(e, 1);
        setNotes(co);

    }
  return (
    <div className='h-screen w-full bg-gray-950 text-shadow-fuchsia-100 lg:flex lg:items-center  lg:justify-center relative '>
    <form onSubmit={addnotes} className=' flex   flex-col lg:w-1/2 items-start z-10 p-10'>
       
        
        <input type="text" value={title} onChange={(e)=> setTitle(e.target.value)} placeholder='enter note heading' className='m-2 border-2 border-amber-50 text-amber-50 outline-0 bg-gray-900 h-15 px-5 py-2 w-full text-black-800 rounded text-center'/>
        <textarea type="text" value={details} onChange={(e)=> setDetails(e.target.value)} placeholder='enter your details ' className='m-2 border-2 border-amber-50 outline-0 bg-gray-100 h-50 px-5 w-full py-2 text-black-800 rounded-2xl'/>
        <button type="submit" className='text-gray-9000 active:scale-90 bg-gray-100 px-5 py-2 m-2 w-full rounded-lg '>Submit</button>
        
        {/* <img src="https://cdn.pixabay.com/photo/2017/03/18/17/46/notepad-2154581_640.png" alt="notes background" className='absolute right-0 top-0'/> */}
        {/* <div>start</div> */}
        </form>

    
      
      <div id='no' className='  flex flex-nowrap relative overflow-auto scroll-smooth lg:w-1/2   p-10 rounded-lg '>
        {/* <div className='  bg-red-500'> */}
            {note.map((items, index)=>{
                return <div key={index} className="m-4 p-6 h-52 w-40 shrink-0 text-gray-800 bg-[url('https://marketplace.canva.com/EAGq4e4Rb4E/1/0/1131w/canva-purple-and-white-clean-lines-notes-flyer-7gTxcKZdBQM.jpg')] overflow-hidden rounded-lg bg-cover bg-center ">

                    <button onClick={() => del(index) } className=' top-2 cursor-pointer active:scale-90 right-2 text-gray-800 bg-purple-400 rounded-3xl hover:text-red-400'><X /></button>
                    {/* <h2 className='bg-gray-800 py-1 px-1 rounded-4xl w-8 '><X /></h2> */}
                    <h2 className='font-bold text-xl'>{items.heading}</h2>
                    <p>{items.details}</p>

                    
                </div>
            })}
        {/* </div> */}
        
      </div>
      
    </div>
  )
}

export default Page3
