function verPedido(){
    let lanche = document.getElementById("lanche").value.toLowerCase();

    let resultado = document.getElementById("resultado");

    switch (lanche) {
        case "hamburguer":resultado.innerHTML = ".=🍔hamburguer custa R$ 15";
            break;

        case "pizza":resultado.innerHTML = ".=🍕 pizza custa R$ 20";
            break;

        case "hot dog":resultado.innerHTML = ".=🌭 hot dog custa R$ 10";
            break;

            case "batata frita":resultado.innerHTML = ".=🍟 batata frita custa R$ 12";
            break;

        case "refrigerante":resultado.innerHTML = ".=🥤 refrigerante custa R$ 8";
            break;

            default:resultado.innerHTML = "Lanche não encontrado";
    }
}