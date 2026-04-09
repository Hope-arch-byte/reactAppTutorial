import React from 'react'

const FirstComponent = () => {
  return (
    <div>
        <h1>Welcome to my react app</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eum veritatis commodi, nulla deleniti odio quibusdam? Assumenda impedit laborum iste obcaecati, magnam totam aliquid, deleniti consequatur molestiae delectus harum esse! Quidem!</p>

        <h2>My bio</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem quaerat doloribus ad dolore tempore eligendi accusamus quibusdam repellendus obcaecati quos excepturi corporis delectus praesentium iure, consequuntur quam minima sapiente fugiat!</p>

        <h3>About me</h3>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nobis, doloremque consequuntur nisi tempore debitis cupiditate voluptas repudiandae delectus asperiores aut perferendis a deserunt soluta eaque sint sunt vero. Reiciendis, necessitatibus?</p>

        <h3>Hobbies</h3>
        <ol>
        <li>reading books</li>
        <li>watching movies</li>
        <li>Swimming</li>

        </ol>
        <br />

        <h2>Student table</h2>
        <center>
        <table border={1} width={700}  cellPadding={20}> 
        <tr>
          <th>name</th>
          <th>Age</th>
          <th>marks</th>
        </tr>
        <tr>
          <td>John</td>
          <td>20</td>
          <td rowSpan={2}>300</td>
        </tr>
        <tr>
          <td>Mary</td>
          <td>15</td>

        </tr>

        </table>
        </center>

    </div>
  )
}

export default FirstComponent