const selectDiasProduccion = document.getElementById('id-select-dias')
const btnCargarProduccion = document.getElementById('id-btn-cargar-produccion')
const btnPresentar = document.getElementById('id-btn-presentar-produccion')
const txtPresentarProduccion = document.getElementById('id-listado-produccion')
const btnMayorProduccion = document.getElementById('id-btn-mayor-produccion')
const txtMayorProduccion = document.getElementById('id-txt-mayor-produccion')

const btnTotalProduccion = document.getElementById('id-btn-total-produccion')
const txtTotalProduccion = document.getElementById('id-txt-total-produccion')
const btnMenorProduccion = document.getElementById('id-btn-menor-produccion')
const txtMenorProduccion = document.getElementById('id-txt-menor-produccion')
const btnPromedio = document.getElementById('id-btn-promedio')
const txtPromedio = document.getElementById('id-txt-promedio')
const btnSobrePromedio = document.getElementById('id-btn-sobre-promedio')
const txtSobrePromedio = document.getElementById('id-txt-sobre-promedio')
const btnCritica = document.getElementById('id-btn-critica')
const txtCritica = document.getElementById('id-txt-critica')
const btnRepetida = document.getElementById('id-btn-repetida')
const txtRepetida = document.getElementById('id-txt-repetida')

let vetorProduccion = []
const diasSemana = [ "lunes", "martes", "miercoles", "jueves", "viernes", "sabado","domingo"]

btnCargarProduccion.addEventListener('click' , function (e){
    const dimension = selectDiasProduccion.value
    vetorProduccion=[]
    cargarProduccion(dimension)
})

btnPresentar.addEventListener('click', function(e){
    txtPresentarProduccion.value = vetorProduccion.join(',')
})

btnTotalProduccion.addEventListener('click', function(e){
    const total = calcularTotal()
    txtTotalProduccion.value = total
})

btnMayorProduccion.addEventListener('click', function(e){
    const indice = mayorProduccion()
    const mayor = vetorProduccion[indice]
    txtMayorProduccion.value = mayor
})

btnMenorProduccion.addEventListener('click', function(e){
    const indice = menorProduccion()
    const menor = vetorProduccion[indice]
    txtMenorProduccion.value = menor
})

btnPromedio.addEventListener('click', function(e){
    const promedio = calcularPromedio()
    txtPromedio.value = promedio
})

function cargarProduccion(dimension){
    for ( let i = 0 ; i < dimension ; i++){
        const numAleatorio = Math.ceil(Math.random() * 1000)
        vetorProduccion[i]= numAleatorio
    }
}

function calcularTotal() {
    let suma = 0
    for(let i = 0; i < vetorProduccion.length; i++) {
        suma = suma + vetorProduccion[i]
    }
    return suma
}

function mayorProduccion(){
    let mayor = 0;
    let indice = 0

    for( let i = 0 ; i < vetorProduccion.length ; i++){
        const produccion = vetorProduccion[i]
        if( produccion > mayor ){
            mayor = produccion
            indice = i
        }
    }
    return indice
}

function menorProduccion() {
    let menor = vetorProduccion[0]
    let indice = 0
    for(let i = 1; i < vetorProduccion.length; i++) {
        const produccion = vetorProduccion[i]
        if(produccion < menor) {
            menor = produccion
            indice = i
        }
    }
    return indice
}

function calcularPromedio() {
    let total = calcularTotal()
    let promedio = 0
    if (vetorProduccion.length > 0) {
        promedio = total / vetorProduccion.length
    }
    return Math.floor(promedio) 
}
