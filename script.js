function inserir(data){
    document.querySelector('#visor').value += data;
}

function limpar(){
    document.querySelector('#visor').value = ('');
}

function apagar(){
    const display = document.querySelector('#visor');
    display.value = display.value.slice(0,-1);
}

function trocarSinal(){
    let valor = parseFloat(visor.value);
    valor = valor * -1;
    visor.value = valor;
}

function porcentagem(){
    let valor = parseFloat(visor.value);
    valor = valor / 100;
    visor.value = valor;
}

function igual(){
    const display = document.querySelector('#visor');
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}