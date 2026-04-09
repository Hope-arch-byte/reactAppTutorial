import React, { useState } from 'react'

const ThirdComponent = () => {
    // Initialize our hooks

    const[number,setNummber]=useState(10)
    const [marks,setMarks]=useState(30)
    const[age,setAge]=useState(12)
    const[county,setCounty]=useState("Nakuru")
  return (
    <div>
        <h2>Welcome to my third component</h2>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Explicabo, laborum! Reprehenderit numquam in earum illo fugit. Doloribus repudiandae aliquid enim, in tempora nesciunt adipisci veritatis iste ad at, aliquam numquam?</p>
        <br />

        <h2>Current number:{number}</h2>

        {/* Update the current number to a different number */}

         <button onClick={()=>setNummber(number+1)}>Update number</button>
        <br /><br /> 

        <h2>Current marks:{marks}</h2>

        <button onClick={()=>setMarks(90)}>Update marks</button>
        <br /><br />

        <h2>Current age:{age}</h2>
        <button onClick={()=>setAge(17)}>Update age</button>
        <br /><br />


        <h2>Current county:{county}</h2>
        <button onClick={()=>setCounty("Nairobi")}>update of county</button>
        <br /><br /><br />


    </div>
  )
}

export default ThirdComponent