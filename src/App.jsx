import React, { useState, useEffect } from 'react'
import Navbar from './components/ui/navbar'
import Calendar from './components/ui/calendar'
import LoginForm from './components/ui/loginForm'
import './App.css'

function App() {
    const [loggingIn, setLoggingIn] = useState(null);
    const [user, setUser] = useState("");

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            setUser(JSON.parse(storedUser).username);
        }
    }, [loggingIn]);

  return (
    <>
      <Navbar setLoggingIn={setLoggingIn} user={user} />

        { loggingIn ? (
        <LoginForm 
          onClose = {() => {setLoggingIn(null); console.log("pressed")}}
        />
      ) : 
      <div className="calendar-container">
        <Calendar />
      </div>
      }
    </>
  )
}

export default App