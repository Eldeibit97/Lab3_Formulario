import { useState, useEffect, useRef } from "react";
import "./Lab3.css"

export const Lab3 = () => {

  const inputRef = useRef()

  const [formState, setFormState] = useState({
    matricula: '',
    nombre: '',
    apellidos: '',
    edad: '',
    universidad: '',
    carrera: ''
  });
  const [submitted, setSubmitted] = useState(false)

  const { matricula, nombre, apellidos, edad, universidad, carrera } = formState;

  const onInputChange = ({ target }) => {
    const { name, value } = target;
    setFormState({ ...formState, [name]: value })
  }

  const submit = () =>{
    setSubmitted(true);
    inputRef.current.select();
  }

  return (
    <>
      <div class="signupSection">
        <div class="info">
          <h2>Formulario al enviar</h2>
          {submitted ? (
            <div>
              <i class="icon ion-ios-ionic-outline" aria-hidden="true"></i>
              <ul>
                <li><p>{matricula}</p></li>
                <li><p>{nombre}</p></li>
                <li><p>{apellidos}</p></li>
                <li><p>{edad}</p></li>
                <li><p>{universidad}</p></li>
                <li><p>{carrera}</p></li>
              </ul>
            </div> ): (<div> </div>)}
        </div>
        <div class="signupForm" name="signupform">
          <h2>Formulario para llenar</h2>
          <ul class="noBullet">
            <li>
              <input ref={inputRef} type="text" class="inputFields" id="matricula" name="matricula" placeholder="Matricula" value={matricula} onChange={onInputChange}/>
            </li>
            <li>
              <input type="text" class="inputFields" id="nombre" name="nombre" placeholder="Nombre" value={nombre} onChange={onInputChange}/>
            </li>
            <li>
              <input type="text" class="inputFields" id="apellidos" name="apellidos" placeholder="apellidos" value={apellidos} onChange={onInputChange}/>
            </li>
            <li>
              <input type="text" class="inputFields" id="edad" name="edad" placeholder="edad" value={edad} onChange={onInputChange}/>
            </li>
            <li>
              <input type="text" class="inputFields" id="universidad" name="universidad" placeholder="universidad" value={universidad} onChange={onInputChange}/>
            </li>
            <li>
              <input type="text" class="inputFields" id="carrera" name="carrera" placeholder="carrera" value={carrera} onChange={onInputChange}/>
            </li>
            <li id="center-btn">
              <button id="join-btn" onClick={submit}> Enviar </button>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}