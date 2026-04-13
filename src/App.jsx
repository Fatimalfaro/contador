import Teoria from "./components/Teoria"

function App() {
 //aqui va la logica del componente si la tuviera
 const comision = 22
 const curso = 'FullStack'

  return (
    //aqui puedo agregar un poquito de logica
    <main className="container my-3">
      {/*Aqui va el maquetado del componente*/}
      <h1 className="text-center">Práctica de React</h1>
      <Teoria comisionProps={comision} cursoProps={curso} property={'prueba'}></Teoria>
    </main>
    
  )
}

export default App
