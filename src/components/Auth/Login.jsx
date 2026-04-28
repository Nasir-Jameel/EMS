import React, { useState, useContext } from 'react'


const Login = ({handleLogin}) => {



  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()
    handleLogin(email, password)
    setEmail("")
    setPassword("")
  }

  return (
    <div className="flex justify-center items-center h-screen bg-transparent">
      <div className="border-2 border-red-500 p-8 rounded-xl w-80 bg-transparent shadow-lg">

        <form onSubmit={submitHandler} className="flex flex-col gap-4">

          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Enter email"
            className="p-3 border rounded text-black"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Enter password"
            className="p-3 border rounded text-black"
          />

          <button className="p-3 bg-red-500 text-white rounded">
            Login
          </button>

        </form>

      </div>
    </div>
  )
}

export default Login