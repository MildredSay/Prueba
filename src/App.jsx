import {useState} from 'react'
import './App.css'

function App(){
  const[estado, setEstado] = useState('')
  const[estado2, setEstado2] = useState('')
  const[estado3, setEstado3] = useState('')

  function handleClick3 (){
    const num1 = Number(estado)
    const num2 = Number(estado2)

    const aleatorio = Math.floor(Math.random() * (num2 - num1 + 1)) + num1
    setEstado3(aleatorio)

  }
  return (
    <div className="App"> 
      <p className="Instrucciones">Ingresa el rango mínimo y máximo para generar un número</p>

        <div className="input">  
          <div className = "input2"> 
          <p>Mínimo</p>
          <input type="number" value={estado} className="input" onChange={(e) => setEstado(e.target.value)} placeholder="Ingrese un número mínimo" />
        </div>
        <br/><br/>
          <div className="input2"> 
          <p>Máximo</p>
        <input type="number" value={estado2} className="input" onChange={(e) => setEstado2(e.target.value)} placeholder="Ingrese un número máximo" />
          </div>
        </div>

        <br/><br />
      <button className="btn" onClick={handleClick3}>Generar</button>
      <h1 className="resultado">El número es: {estado3}</h1>
    </div>
  )
}
export default App