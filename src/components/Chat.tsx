import { useEffect, useRef, useState, type FormEvent } from "react";

export default function Chat({author} : {author:string}){
  const connection = useRef<WebSocket>(undefined);
  const input = useRef<HTMLInputElement>(undefined);

  const [messages, setMessages] = useState<Array<String>>([]);

  useEffect(()=>{
    const socket = new WebSocket("ws://localhost:3000");

    socket.addEventListener('open', (event)=>{
      socket.send(`${author}`)
    })

    socket.addEventListener('message', (event)=>{
      setMessages((prev)=>[...prev, event.data])
    })

    connection.current = socket

    return () => socket.close()
  },[])

  function handleSubmit(event:FormEvent<HTMLFormElement>){
    event.preventDefault()
    connection.current?.send(input.current!.value);
    input.current!.value = ''
  }

  return(
    <div className="items-center justify-center h-full flex flex-col gap-5">

      <div className="border-2 border-sky-500 h-1/2 w-1/3">
        {messages.map((message,index)=>{
          return (
            <div className="text-red-500" key={index}>
              {message}
            </div>
          )
        })}
      </div>

      <form onSubmit={handleSubmit} className="w-1/3">
        {/*@ts-ignore*/}
        <input type="text" className="border-2 border-sky-500 w-full" ref={input}/>
      </form>

    </div>
  )
}
