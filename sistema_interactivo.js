const nombre = prompt("ingresa tu nombre")

let edad = parseInt(prompt("ingresa tu edad"))

if (isNaN(edad)) {
    console.error("Error: Por favor, ingresa una edad válida en números.")
} else {
    if (edad >= 18) {
        alert(`hola ${nombre} eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`)
    } else {
        alert(`hola ${nombre} eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`)
    }
}
