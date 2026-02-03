console.log("Conexion exitosa");

//Aquí están las variables 

let primerNumeroAComparar = prompt("Introduce el primer número");
let segundoNumeroAComparar = prompt("Introduce el segundo número");
let tercerNumeroAComparar = prompt("Introduce el tercer número");




//Imprimo en consola los números 
console.log(`Los números son ${primerNumeroAComparar}, ${segundoNumeroAComparar}, ${tercerNumeroAComparar}`);


//Primera condición el primer número es más grande que el número 1 y número 2

if(  ( primerNumeroAComparar >  (segundoNumeroAComparar && tercerNumeroAComparar))) {

     if(segundoNumeroAComparar > tercerNumeroAComparar){

        alert(`El mayor es ${primerNumeroAComparar}, el de enmedio es ${segundoNumeroAComparar} y el último es ${tercerNumeroAComparar}`);

    } else{

        alert(`El mayor es ${primerNumeroAComparar}, el de enmedio es ${tercerNumeroAComparar} y el último es ${segundoNumeroAComparar}`);
    }

// Segunda condición: el numero tres es más grande que el 1 y el 2

}

else if( (tercerNumeroAComparar > (primerNumeroAComparar && segundoNumeroAComparar))){

    if(primerNumeroAComparar > segundoNumeroAComparar){

        alert(`El mayor es ${tercerNumeroAComparar}, el de enmedio es ${primerNumeroAComparar} y el último es ${segundoNumeroAComparar}`);
    }else {

        alert(`El mayor es ${tercerNumeroAComparar}, el de enmedio es ${segundoNumeroAComparar} y el último es ${primerNumeroAComparar}`);

    }


    //Tercera condición: el número 2 es más grande que el número 1 y número 3

}

else if(segundoNumeroAComparar > primerNumeroAComparar && tercerNumeroAComparar){

    if(primerNumeroAComparar > tercerNumeroAComparar){
 
        alert(`El mayor es ${segundoNumeroAComparar}, el de enmedio es ${primerNumeroAComparar} y el último es ${tercerNumeroAComparar}`);

    }else{
        
        alert(`El mayor es ${segundoNumeroAComparar}, el de enmedio es ${tercerNumeroAComparar} y el último es ${primerNumeroAComparar}`);

    }

}else if(primerNumeroAComparar == segundoNumeroAComparar == tercerNumeroAComparar){

    alert("Todos los números son iguales");
}