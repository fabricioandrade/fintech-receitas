// Formata o campo "Valor" no padrão brasileiro enquanto o usuário digita.
// Ex.: digitando 100000, o campo mostra 1.000,00
const campoValor = document.getElementById('valor');

campoValor.addEventListener('input', () => {
    // Remove tudo o que não for número
    const digitos = campoValor.value.replace(/\D/g, '');

    // Campo vazio ou só zeros: deixa vazio, para o "required" bloquear o envio
    if (Number(digitos) === 0) {
        campoValor.value = '';
        return;
    }

    // Os dois últimos dígitos são os centavos
    const valor = Number(digitos) / 100;

    // Formata no padrão brasileiro: ponto nos milhares, vírgula nos centavos
    campoValor.value = valor.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
});