import { useState } from 'react'
import './App.css'
// import Welcome from './components/Welcome';
// import UserCard from './components/UserCard';
// import Colors from './components/Colors';
// import UserCard2 from './components/UserCard2';
// import Buttons from './components/Buttons';

// function App(){
//    return(
//    <div className='card'>
//     <Welcome/>
//     <UserCard   
    
//     name ="Louie"
//     age = "35"

//     />


//     <UserCard
    
//     name = "Usman"
//     age = "25"
    
//     />


//     <Colors
    
//     favorite = "Blue"
//     notfavorite = "Yellow"
    
//     />

//     <UserCard2
    
//     subject = "React"
//     id = "300"
    
    
    
//     />
    
// <Buttons

// onClick={() => setCount(count + 1)}
// onClick={() => setCount(count - 1)}



// />


//     </div>



//    );
//    }
//    export default App;

// function App(){
//     const [email,setEmail] = useState("");
//     const [password, setPassword] =useState("");

//     function login(){
//         alert(email);
//     }

// return(

//   <div>
//      <input type="email."
//      placeholder='Email'
//      onChange={(e)=> setEmail(e.target.value)}/>


//      <input type="password"
//      placeholder='Password'
//      onChange={(e)=>setPassword(e.target.value)} />

//      <button onClick={login}>
//         login
//      </button>
//   </div>

// );
// }
// export default App;




function App() {
  const [task, setTask] = useState("");     // input text
  const [tasks, setTasks] = useState([]);   // array of tasks

  function addTask() {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    setTasks([...tasks, task]);  // add new task
    setTask("");                 // clear input
  }

  function deleteTask(index) {
    const updatedTasks = tasks.filter((item, i) => i !== index);
    setTasks(updatedTasks);
  }

  return (
    <div>
      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <div className="task-list">
        {tasks.map((item, index) => (
          <div className="task" key={index}>
            <p>{item}</p>
            <button onClick={() => deleteTask(index)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
