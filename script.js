document.addEventListener('DOMContentLoaded', function() {

    const contactForm = document.getElementById('contact-form');
    const nomeInput = document.getElementById('nome');
    const telefoneInput = document.getElementById('telefone');
    const contactBody = document.getElementById('contact-body');

    // Validação para o campo NOME (só aceita letras e espaços)
    nomeInput.addEventListener('input', function(event) {
        const valor = event.target.value;
        // A expressão regular /[^a-zA-Z\s]/g encontra qualquer caractere que NÃO seja uma letra (maiúscula/minúscula) ou espaço
        event.target.value = valor.replace(/[^a-zA-Z\s]/g, '');
    });

    // Máscara para o campo TELEFONE
    telefoneInput.addEventListener('input', function(event) {
        let valor = event.target.value.replace(/\D/g, ''); // Remove tudo que não é número

        if (valor.length > 11) {
            valor = valor.slice(0, 11);
        }

        if (valor.length > 2) {
            valor = `(${valor.substring(0, 2)}) ${valor.substring(2)}`;
        }
        if (valor.length > 9) {
            valor = `${valor.substring(0, 10)}-${valor.substring(10)}`;
        }
        
        event.target.value = valor;
    });

    contactForm.addEventListener('submit', function(event) {
        
        event.preventDefault();

        const nome = nomeInput.value.trim();
        const telefone = telefoneInput.value.trim();

        if (nome === '' || telefone === '') {
            alert('Por favor, preencha todos os campos.');
            return;
        }

        // Validação adicional para garantir que o telefone tenha o formato completo
        if (telefone.length < 15) {
            alert('Por favor, digite um número de telefone válido com DDD.');
            return;
        }

        const newRow = document.createElement('tr');
        const nameCell = document.createElement('td');
        const phoneCell = document.createElement('td');

        nameCell.textContent = nome;
        phoneCell.textContent = telefone;

        newRow.appendChild(nameCell);
        newRow.appendChild(phoneCell);

        contactBody.appendChild(newRow);

        contactForm.reset();
        
        nomeInput.focus();
    });
});
