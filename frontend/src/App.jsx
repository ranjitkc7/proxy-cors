import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css';
import axios, { AxiosError } from 'axios';


function App() {
  const [jokes, setJokes] = useState([]);

  useEffect(() => {
    axios.get("/api/jokes")
      .then((response) => {
        setJokes(response.data);
      }).catch((error) => {
        console.log(error);
      })
  })
  return (
    <>
      <h1>Hello World From React</h1>
      <p>Jokes : {jokes.length}</p>
      {
        jokes.map((joke, index) => {
          return (
            <div key={index}>
              <p>{joke.title}</p>
              <p>{joke.description}</p>
            </div>
          )
        })
      }
    </>
  )
}

export default App
