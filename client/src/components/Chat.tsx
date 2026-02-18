import React, { useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'

type Message = { id?: string; username?: string; text: string; time: number; system?: boolean }

export default function Chat({ username, room }: { username: string; room: string }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [users, setUsers] = useState<Array<{ id: string; username: string }>>([])
  const [typing, setTyping] = useState<string | null>(null)
  const [text, setText] = useState('')
  const socketRef = useRef<any>(null)
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const socket = io('http://localhost:3000')
    socketRef.current = socket

    socket.emit('join', { username, room })

    socket.on('message', (m: Message) => setMessages(prev => [...prev, m]))
    socket.on('users', (list: any[]) => setUsers(list.map(u => ({ id: u.id, username: u.username }))))
    socket.on('typing', ({ username: who, isTyping }: any) => setTyping(isTyping ? who : null))

    return () => {
      socket.disconnect()
    }
  }, [username, room])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 99999 })
  }, [messages])

  function send() {
    if (!text) return
    socketRef.current.emit('message', text)
    setText('')
  }

  function onTyping(e: React.ChangeEvent<HTMLInputElement>) {
    setText(e.target.value)
    socketRef.current.emit('typing', !!e.target.value)
  }

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-4 flex flex-col h-[80vh]">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="font-semibold">Room: {room}</div>
          <div className="text-sm text-slate-500">You: {username}</div>
        </div>
        <div className="text-sm">
          {users.length} online
        </div>
      </div>

      <div className="flex-1 overflow-auto mb-3" ref={scrollRef}>
        {messages.map((m, i) => (
          <div key={i} className={`mb-2 p-2 ${m.system ? 'text-slate-500 italic' : 'bg-slate-100 rounded'}`}>
            {!m.system && <div className="text-xs text-slate-600">{m.username}</div>}
            <div>{m.text}</div>
            <div className="text-xs text-slate-400">{new Date(m.time).toLocaleTimeString()}</div>
          </div>
        ))}
      </div>

      <div className="mb-2 text-sm text-slate-500">{typing ? `${typing} is typing...` : ''}</div>

      <div className="flex gap-2">
        <input value={text} onChange={onTyping} onKeyDown={e => e.key === 'Enter' && send()} className="flex-1 p-2 border rounded" placeholder="Type a message" />
        <button onClick={send} className="px-4 bg-blue-600 text-white rounded">Send</button>
      </div>
    </div>
  )
}
