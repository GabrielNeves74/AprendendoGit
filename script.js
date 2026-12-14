function teste() {
    console.log('teste');
};
teste();

function sonhar() {
    const div = document.getElementById('sonha');
    const mensagem = document.createElement('p');
    mensagem.innerHTML = "Não se pode saber sem antes tentar!";
    div.appendChild(mensagem);
}