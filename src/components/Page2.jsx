import React, { useState } from 'react'

const Page2 = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [submissions, setSubmissions] = useState([]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim() !== '' && email.trim() !== '') {
            const newSubmission = { name, email };
            setSubmissions([...submissions, newSubmission]);
            setName('');
            setEmail('');
        }
    }

    // const submitt=(e)=>{
    //     e.preventDefault();
    //     if(name.trim() !== '' && email.trim() !== ''){
    //         const sub = {name, email};
    //         setSubmissions([...submissions, sub]);
    //         setName('');
    //         setEmail('');
    //     }
    // }

  return (
    <div className='bg-blue-900 w-full h-screen flex'>
      <form onSubmit={handleSubmit} className='bg-gray-300 w-1/4 m-2 p-3 flex flex-col'>
        <input type="text" value={name} onChange={(e)=> setName(e.target.value)} placeholder='enter your name' className='m-2 p-2 bg-gray-400 text-black-800'/>
        <input type="email" value={email} onChange={(e)=> setEmail(e.target.value)} placeholder='enter your email' className='m-2 p-2 bg-gray-400 text-black-800'/>
        <button type="submit" className='bg-yellow-500 p-2 m-2 rounded-lg'>Submit</button>
      </form>
      <div className='bg-green-200 w-3/4 m-2 p-3'>
        <ul>
            {submissions.map((submission, index) => (
                <li key={index} className='bg-purple-400 m-2 p-2 text-white'>
                    Name: {submission.name}, Email: {submission.email}
                </li>
            ))} 
        </ul>
      </div>
    </div>
  )
}

export default Page2
