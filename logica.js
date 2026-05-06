const input=document.getElementById("h1")
const input2=document.getElementById("h2")
const input3=document.getElementById("h3")
const boton=document.getElementById("boton")
let arreglo=[]
let div=document.getElementById("caja")

boton.addEventListener("click", suma)

function suma () {
    let nombre=input.value
    let DPI=input2.value 
    let Correo=input3.value

    const objeto ={
        nombre:nombre,
        DPI:DPI,
        Correo:Correo

    }
    arreglo.push(objeto)
    console.log(arreglo)

    div.innerHTML = div.innerHTML +
    `<div>
    <p>${objeto.nombre}</p>
    <p>${objeto.DPI}</p>
    <p>${objeto.Correo}</p>
    </div>`

}