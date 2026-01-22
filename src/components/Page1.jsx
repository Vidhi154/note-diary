import React from 'react'
import { use , useState } from 'react'
const Page1 = () => {

    const [a, setA] = useState(20);
  const [b, setB] = useState(0);
  const [c, setC] = useState('');
  const [list, setList] = useState([]);

  // const btn = () => {
  //   setA(a + 1);
  // }

  const btn=() => setA(a + 1);
  const rest=() => setA(0);
  // const submit=() => {
  //   setC()
  // };

  const submit=(e) => {
    e.preventDefault();
    if (c.trim() !== '') {
      const nn = [...list];
      nn.push(c);
      setList(nn);
      setC('');
      // setList([...list, c]);
      // setC('');
    }
  };
  return (
    <div className='bg-red-600'>
      <h1>value of a is {a}</h1>
      <button onClick={() => setA(a + 1)} className='bg-green-500 p-2 m-2 rounded-lg'>Click Me</button>
      <button onClick={rest} className='bg-blue-500 p-2 m-2 rounded-lg'>Reset</button>
      <div>
        <h1>here are the name</h1>
        <ul>
          {list.map((item, index) => (
            <li key={index} className='bg-purple-400 m-2 p-2 text-white'>{item}</li>
          ))}
        </ul>
        {/* <ul>
          <li className='bg-purple-400 m-2 p-2 text-white'>vidhi</li>
          <li className='bg-purple-400 m-2 p-2 text-white'>abc</li>
          <li className='bg-purple-400 m-2 p-2 text-white'>xyz</li>
        </ul> */}
      </div>
      <input type="text" value={c} onChange={(e) => setC(e.target.value)} placeholder='enter your name' className='m-2 p-2 bg-pink-400 text-red-800'/>
      <button onClick={submit} className='bg-yellow-500 p-2 m-2 rounded-lg'>Submit</button>
    </div>
  )
}

export default Page1
