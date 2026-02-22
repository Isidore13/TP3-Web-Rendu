import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Counter';
import ToDoList from './ToDoList';
import FormContact from "./FormContact.tsx";
import MultiStepForm from "./MultiForm.tsx";
import ProductFilter from "./ProductFilter.tsx";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
          <Counter/>
          <ToDoList/>
          <FormContact/>
          <MultiStepForm/>
          <ProductFilter/>
      </div>
    </>
  )
}

export default App
