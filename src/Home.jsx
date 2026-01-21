import React, { useState } from 'react';

export default function Home() {

  const [ age , setAge ] = useState(10);

function ChangeCount(){
  
    setAge(Math.round(Math.random()*100))
  
}

  return <> 
  <hr />
    <h2 className={age >50 ? "bg-info" : "bg-primary"}>{age}</h2>
    <button onClick={()=>ChangeCount()} className='bg-black'>Change Count</button>
  </>
}
