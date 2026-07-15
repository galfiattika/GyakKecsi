import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

interface Todo {
  id: number;
  text: string;
}

const initialTodos: Todo[] = [
  { id: 1, text: "React Native környezet beállítása" },
  { id: 2, text: "ASP.NET Core API megtervezése" },
  { id: 3, text: "MongoDB séma létrehozása" }
];


function App() {
  const [todos, setTodos] = useState<Todo[]>(initialTodos)
  const [inputValue, setInputValue] = useState('')

  const addTodo = ()=> {
    if (inputValue.trim() === '') return;
    const newTodo: Todo = {
      id: Date.now(),
      text: inputValue
    };

    setTodos([...todos, newTodo]);
    setInputValue('');
  };

  

  return (
    <div className="app-container">
      <h1>Kecsi Teendők</h1>
      
      <div className="input-group">
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Írj be valamit..."
        />
        <button onClick={addTodo}>OK</button>
      </div>

      <div className="todo-list">
        {todos.map((todo) => (
          <div key={todo.id} className="todo-card">
            {todo.text}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App
