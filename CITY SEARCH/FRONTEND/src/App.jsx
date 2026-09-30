import { Routes, Route } from "react-router-dom";
import BasicForm from "./forms/BesicForm";
import Form2 from "./forms/Form2";


const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<BasicForm />} />
        <Route path="/form2" element={<Form2 />} />

      </Routes>
    </>
  )
}

export default App
