import { useState } from "react"

function CrearProducto(){

    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [precio, setPrecio] = useState("")
    const [stock, setStock] = useState("")
    const [categoria, setCategoria] = useState("")
    const [estado, setEstado] = useState("")

    async function guardar(event){
        event.preventDefault()
            await fetch('https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/productos?select=*',{
                method: "POST",
                headers:{
                    "Content-Type": "application/json",
                    apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                    authorization: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
                },
                body:JSON.stringify({nombre:nombre,descripcion:descripcion,precio:precio,stock:stock,categoria:categoria,estado:estado})
            })
    }

    return(
        <div>
            <h2>CREAR PRODUCTO</h2>
            <form onSubmit={guardar}>
                <input type="text" placeholder="Nombre" onChange={(event) => setNombre(event.target.value)}/>
                <input type="text" placeholder="Descripcion" onChange={(event) => setDescripcion(event.target.value)}/>
                <input type="text" placeholder="Precio" onChange={(event) => setPrecio(event.target.value)}/>
                <input type="text" placeholder="Stock" onChange={(event) => setStock(event.target.value)}/>
                <input type="text" placeholder="Categoria" onChange={(event) => setCategoria(event.target.value)}/>
                <input type="text" placeholder="Estado" onChange={(event) => setEstado(event.target.value)}/>
                <button type="submit">Guardar</button>
            </form>
        </div>
    )
}

export default CrearProducto