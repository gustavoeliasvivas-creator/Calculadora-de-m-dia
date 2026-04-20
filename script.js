const inputs = document.querySelectorAll("input");
inputs.forEach(input => {
    input.addEventListener("input", calcular);
});

function calcular(){
    let soma = 0;
    inputs.forEach(input => {
        soma += Number(input.value) || 0;
    });
    console.log(soma)
    const resultado =  document.getElementById("resultado");
    resultado.innerText = soma
}

