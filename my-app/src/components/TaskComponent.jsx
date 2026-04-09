import React from 'react'

const TaskComponent = () => {
  return (
    <div>
        <h1>Welcome to Task Component</h1>
        <p >Lorem, ipsum dolor sit amet consectetur adipisicing elit. Labore ipsum recusandae molestias necessitatibus itaque sequi repellendus nam quisquam consequuntur cupiditate. Earum at molestias dignissimos deserunt veritatis iste animi similique sed.</p>

        <h2>React is FUN</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. At corporis reprehenderit assumenda! Consequatur soluta voluptates non doloremque sapiente nostrum nisi ex, facere et recusandae, quae quo debitis dolores iste voluptatibus?</p>

        <h2>Fives things i have learnt</h2>
        <ul type='square'>
          <li>React is a javascript library that is used to make the user interface.It is widely used by major companies like facebook(who developed it and also maintains it),netflix and instagram.</li>
          <li>The app structure contains node_module - that has dependencies we use i our project,src - where wwrite our code, {}package-lock.json - locks what is in the package.json and also contains project nam eand the version. </li>
          <li>For us to view our work it must be writtn in app.js and to make work easier for us and tidy we create componets which we wwilll just inport in app.js instead of write everything inside it.</li>
          <li>Binding variables in react we have two of them local variable and state variable.These variabls enable us to connect javascript to or jsx.</li>
          <li>In this state variable we have react hooks.React hooks - allows us to use state and other react features in the functional componets.When using Hooks we use event listeners which listens when user clicks or pressses a button and it call the 'setState' to update a number </li>



        </ul>

   




    </div>
  )
}

export default TaskComponent