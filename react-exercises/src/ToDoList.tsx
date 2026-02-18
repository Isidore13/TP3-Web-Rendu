import {useState} from "react";


interface ToDo{
    id: number;
    text: string;
    completed: boolean;
}

function TodoList() {
    const [todos, setTodos] = useState<ToDo[]>([]);
    const [input, setInput] = useState('');

    const addTodo = (text: string) => {
        const newTodo = {
            id: Date.now(),
            text: text,
            completed: false
        };

        // ✅ Nouveau tableau avec spread
        setTodos([...todos, newTodo]);
    };

    const toggleTodo = (id: number) => {
        // ✅ map crée un nouveau tableau
        setTodos(todos.map(todo =>
            todo.id === id
                ? { ...todo, completed: !todo.completed }
                : todo
        ));
    };

    const removeTodo = (id: number) => {
        // ✅ filter crée un nouveau tableau
        setTodos(todos.filter(todo => todo.id !== id));
    };

    return (
        <div>
            <div>
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    placeholder="Nouvelle tâche..."
                />
                <button onClick={() => addTodo(input)}>Ajouter</button>
            </div>

            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>
                        {todo.text}
                        <button onClick={() => removeTodo(todo.id)}>Supprimer</button>
                        <input type="checkbox" onClick={() => toggleTodo(todo.id)}/>
                    </li>
                ))}
            </ul>

            <div>
                {todos.filter(todo => todo.completed).length} tâches terminées sur {todos.length}
            </div>
        </div>
    );
}

export default TodoList
