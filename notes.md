# Client vs. Server

## Server

- The server receives requests from clients, prepares the data or web page, and sends it back to the client.  
  **Example:**  
- The server runs on Express/Node.js.  
- It waits for requests that come from the client (GET, POST, PUT, DELETE, etc).  
- Upon receiving a request, the server sends back a response like a JSON object.

## Client

- The client is the browser (e.g., Chrome, Firefox, etc.).  
- It runs HTML, CSS, and JavaScript in your browser.  
- Sends requests (like clicking a link or submitting a form).  
- Receives responses from the server and displays them.

---

## Creating an HTTP Server with Express

```js
const { createServer } = require('node:http');
const app = express();
const server = createServer(app);
```

- `createServer` is Node.js's web server engine.  
- It listens for HTTP requests from browsers.  
- The `server` is the actual HTTP server created.  
- This server is then passed to the Express app to handle requests (serving HTML, CSS, JS, handling browser GET and POST requests).

### In simpler terms:

> “Hey, when a browser sends a request to this HTTP server (like asking for index.html), just let my Express app handle it.”

### Responsibilities:

- **HTTP Server**:  
  Deals with network stuff — listening on a port, managing connections.

- **Express App**:  
  Handles routing and content logic — deciding which file or response to send.

---

## 💡 Important for Socket.IO

Socket.IO needs access to the actual HTTP server object because it listens for a **special kind of request** to upgrade the connection into a **WebSocket**.

### That’s why you do:

```js
const io = new Server(server);
```

- This creates a Socket.IO server and attaches it to the existing HTTP server.  
- It enables and handles **real-time communication**.

---

## Express App

```js
const app = express();
```

- `app` is like the website's backend brain.  
- It’s the backend framework used to serve HTML, CSS, and JS (aka the frontend), define routes, and handle form submissions, APIs, etc.

---


--- 

## JavaScript 
```js 
function startGame() {
  isCircleTurn = false;
  cellValues.forEach((cell) => {
    cell.addEventListener("click", handleTurn, { once: true });
  });
  setHover();
}
```

- cellValues.forEach((cell) => {...}); iterates over each element in the cellValues array 
- for every cell, the provided function (handleTurn) is executed 
- in other words, an event listener is added to all the cells once startgame() is instantiated

```js
function handleTurn(e) {
    const cell = e.target;
}
```

- e is the event object passed to the function when the event (click) occurs
- e.target is the actual html element that was clicked on - one of the cells on the board 
- i.e. if you clicked on the top-left cell, e.target would be that exact <div> with the data-cell attribute for that position 

```js
const boardCells = document.querySelectorAll("[data-cell]");
const cellArr = [...boardCells];
```

- ... is the spread operator in JS, and [...boardCells] is using it to create a new array from something that isn't a regular array
- boardCells is a NodeList, which doesn't support many array functions 
- [...boardCells] unpacks all the elements in the NodeList and places them into a brand-new true array 

```js
const cellStates = cellsArray.map((cell) => {
  if (cell.classList.contains("x")) return "X";
  if (cell.classList.contains("o")) return "O";
  return null;
});
```

- .map() takes an array and creates a new array by applying a function to each element 
- cellsArray is the regular array version of boardCells
- all the cells are applied a function
- (cell) => { ... } takes each individual cell as a parameter and is applied with whatever is in the brackets
- if the cell contains either CLASS_X or CLASS_O it returns its respective symbol for it to be stored in cellStates 


```js
const rooms = new Map();
```
- Map is the built-in data structure in JS 



--- 
## Glossary

**Web server engine** – A program that handles incoming web requests and sends back responses over the internet using the HTTP protocol.

---
## Focus:
**Backend development (core)** 
- designing events like createGame, joinGame, playerMove
- managing server-side state
- handling real-time communication

**Systems Design (emerging)**
- using Redis for scalability 
- tracking unique IDs, game states, and distributed storage (session management & state synchronization)
- considering multiple servers (real-time systems)

