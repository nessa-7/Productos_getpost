import { useEffect, useState } from "react"

function ProductosGet(){

    const [producto, setProducto] = useState([])

        useEffect(() => {
            fetch('https://skojryaxbquqtwvuyhfv.supabase.co/rest/v1/productos?select=*',{
                headers: {
                    apikey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998',
                    authorization: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNrb2pyeWF4YnF1cXR3dnV5aGZ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MTQ0MTUsImV4cCI6MjA3MzA5MDQxNX0.nZMSWKNIve_UmSe1KEehy9ocL2FIR25QflnccDRQ998'
                }
            })
            .then((respuesta) => respuesta.json())
            .then((data) => setProducto(data))
        },[])


    return(
        <div>
            <h2>LISTADO PRODUCTOS</h2>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Nombre</th>
                        <th>Descripcion</th>
                        <th>Precio</th>
                        <th>Stock</th>
                        <th>Categoria</th>
                        <th>Estado</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        producto.map((prod) => (
                            <tr>
                                <td>{prod.id}</td>
                                <td>{prod.nombre}</td>
                                <td>{prod.descripcion}</td>
                                <td>{prod.precio}</td>
                                <td>{prod.stock}</td>
                                <td>{prod.categoria}</td>
                                <td>{prod.estado}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default ProductosGet