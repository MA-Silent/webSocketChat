import { serve, type ServerWebSocket } from "bun";
import index from "./index.html";

const clients:Array<ServerWebSocket> = [];

const server = serve({
  routes: {
    "/*": index,
  },

  fetch(req, server) {
    // @ts-ignore
    const succes = server.upgrade(req, {data: {author: (Math.random()*1000).toPrecision(3)}})
    if (succes) return;
    return new Response("Upgrade failed", { status: 500 });
  },

  websocket: {
    data: {} as {author : number},

    open(ws){
      clients.push(ws);
    },

    close(ws){
      if(clients.indexOf(ws) != -1){
        clients.splice(clients.indexOf(ws), 1);
      }
      clients.forEach((client)=>{
        client.send(`${ws.data.author} Left the chat`)
      })
    },

    async message(ws, message){
      clients.forEach((client)=>{
        client.send(`${ws.data.author}: ${message}`);
      })
    }
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: false,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`Server running at ${server.url}`);
