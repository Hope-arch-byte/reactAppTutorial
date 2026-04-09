import React from 'react'

const SecondComponent = () => {
    // local variables
    let message="I love programming"
    const age=18
    let height=180
    let weight=80
  return (
    <div>
        <h1>Welcome to my second component</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea ex adipisci, incidunt perspiciatis facere repellendus architecto eligendi necessitatibus alias dicta, ipsa, non officiis pariatur optio earum! Dolorum placeat modi quis.</p>

        <dl>
            <dt>node_modules</dt>
            <dd>This contains npm packages together with dependencies that we use in our project</dd>

            <dt>readme</dt>
            <dd>contains the documentation for our project</dd>

            <dt>package json</dt>
            <dd>contains dependencies just like node modules which we use in our project</dd>

            <dt>src</dt>
            <dd>source is where we write our code. it has app.js being the main component with other many componets that one creates.</dd>


        </dl>

    {/* binding variables inside this jsx */}

    <h3>My name is Adrian {message} and i am {age} years old</h3>
    <h3>John is {height}cm tall and has a weight {weight}kg</h3>

    </div>
  )
}

export default SecondComponent