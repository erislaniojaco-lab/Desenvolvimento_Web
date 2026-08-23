const perguntas = document.querySelectorAll('.faq-question');

perguntas.forEach((pergunta) => {
    pergunta.addEventListener('click', () => {
        const item = pergunta.closest('.faq-item');
        const resposta = item.querySelector('.faq-answer');
        const aberto = pergunta.getAttribute('aria-expanded') === 'true';

        // Fecha outras perguntas abertas 
        document.querySelectorAll('.faq-item').forEach((outroItem) => {
            const outraPergunta = outroItem.querySelector('.faq-question');
            const outraResposta = outroItem.querySelector('.faq-answer');

            if (outroItem !== item) {
                outroItem.classList.remove('aberto');
                outraPergunta.setAttribute('aria-expanded', 'false');
                outraResposta.hidden = true;
            }
        });

        pergunta.setAttribute('aria-expanded', String(!aberto));
        item.classList.toggle('aberto', !aberto);
        resposta.hidden = aberto;
    });
});

const formulario = document.getElementById('formContato');

if (formulario) {
    formulario.addEventListener('submit', (event) => {
        event.preventDefault();

        const nome = document.getElementById('nome');
        const email = document.getElementById('email');
        const telefone = document.getElementById('telefone');
        const assunto = document.getElementById('assunto');
        const mensagem = document.getElementById('mensagem');
        const mensagemSucesso = document.getElementById('mensagemSucesso');

        limparErros();
        mensagemSucesso.textContent = '';
        mensagemSucesso.classList.remove('visivel');

        let valido = true;

        if (nome.value.trim() === '') {
            mostrarErro(nome, 'Informe seu nome completo.');
            valido = false;
        }

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '') {
            mostrarErro(email, 'Informe seu e-mail.');
            valido = false;
        } else if (!regexEmail.test(email.value.trim())) {
            mostrarErro(email, 'Digite um e-mail válido.');
            valido = false;
        }

        const telefoneLimpo = telefone.value.replace(/\D/g, '');
        if (telefoneLimpo.length < 10) {
            mostrarErro(telefone, 'Informe um telefone válido.');
            valido = false;
        }

        if (assunto.value === '') {
            mostrarErro(assunto, 'Selecione um assunto.');
            valido = false;
        }

        if (mensagem.value.trim() === '') {
            mostrarErro(mensagem, 'Digite sua mensagem.');
            valido = false;
        } else if (mensagem.value.trim().length < 20) {
            mostrarErro(mensagem, 'A mensagem deve ter pelo menos 20 caracteres.');
            valido = false;
        }

        if (valido) {
            mensagemSucesso.textContent = '✓ Solicitação enviada com sucesso!';
            mensagemSucesso.classList.add('visivel');
            formulario.reset();
        }
    });

    // Remove a mensagem de erro quando o usuário começa a corrigir o campo.
    formulario.querySelectorAll('input, select, textarea').forEach((campo) => {
        campo.addEventListener('input', () => removerErro(campo));
        campo.addEventListener('change', () => removerErro(campo));
    });
}

function mostrarErro(campo, mensagem) {
    const container = campo.closest('.campo');
    const erro = container.querySelector('.erro');

    container.classList.add('invalido');
    erro.textContent = mensagem;
}

function removerErro(campo) {
    const container = campo.closest('.campo');
    const erro = container.querySelector('.erro');

    container.classList.remove('invalido');
    erro.textContent = '';
}

function limparErros() {
    document.querySelectorAll('.campo').forEach((campo) => {
        campo.classList.remove('invalido');
        const erro = campo.querySelector('.erro');
        if (erro) erro.textContent = '';
    });
}

const telefoneInput = document.getElementById('telefone');

if (telefoneInput) {
    telefoneInput.addEventListener('input', () => {
        let valor = telefoneInput.value.replace(/\D/g, '').slice(0, 11);

        if (valor.length <= 10) {
            valor = valor.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
        } else {
            valor = valor.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
        }

        telefoneInput.value = valor;
    });
}
