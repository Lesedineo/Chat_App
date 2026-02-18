import React, { useState } from 'react'
import Chat from './components/Chat'

export default function App() {
  const [username, setUsername] = useState('')
  const [room, setRoom] = useState('main')
  const [joined, setJoined] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {!joined ? (
        <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6">
          <h1 className="text-2xl font-semibold mb-4">Join Chat</h1>
          <input className="w-full mb-3 p-2 border rounded" placeholder="Your name" value={username} onChange={e => setUsername(e.target.value)} />
          <input className="w-full mb-3 p-2 border rounded" placeholder="Room" value={room} onChange={e => setRoom(e.target.value)} />
          <button className="w-full bg-blue-600 text-white p-2 rounded" onClick={() => username && setJoined(true)}>Enter</button>
        </div>
      ) : (
        <Chat username={username} room={room} />
      )}
    </div>
  )
}
