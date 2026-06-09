// Gerador de Senhas - Curso Alura
// Aulas: Botões na página, Classes com padrão, Força da senha,
//        Número de caracteres, Gerando senhas, Senhas complexas,
//        Medindo a força da senha, Entropia, Avaliando o software

// --- Conjuntos de caracteres ---
const maiusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const minusculas = 'abcdefghijklmnopqrstuvwxyz';
const numeros    = '0123456789';
const especiais  = '!@#$%^&*';

// --- Referências ao HTML ---
const senhaGerada    = document.getElementById('senha-gerada');
const numCaracteres  = document.getElementById('num-caracteres');
const btnAumentar    = document.getElementById('btn-aumentar');
const btnDiminuir    = document.getElementById('btn-diminuir');
const btnGerar       = document.getElementById('btn-gerar');
const btnCopiar      = document.getElementById('btn-copiar');
const chkMaiusculas  = document.getElementById('chk-maiusculas');
const chkMinusculas  = document.getElementById('chk-minusculas');
const chkNumeros     = document.getElementById('chk-numeros');
const chkEspeciais   = document.getElementById('chk-especiais');
const barraProgresso = document.getElementById('barra-progresso');
const textoForca     = document.getElementById('texto-forca');
const textoEntropia  = document.getElementById('texto-entropia');

// --- Gera a senha ---
function gerarSenha() {
    let pool = '';

    if (chkMaiusculas.checked) pool += maiusculas;
    if (chkMinusculas.checked) pool += minusculas;
    if (chkNumeros.checked)    pool += numeros;
    if (chkEspeciais.checked)  pool += especiais;

    if (pool.length === 0) {
        senhaGerada.textContent = 'Selecione ao menos uma opção';
        atualizarForca(0);
        textoEntropia.textContent = '';
        return;
    }

    const tamanho = parseInt(numCaracteres.value);
    let senha = '';

    for (let i = 0; i < tamanho; i++) {
        const indice = Math.floor(Math.random() * pool.length);
        senha += pool[indice];
    }

    senhaGerada.textContent = senha;

    // Calcula entropia: tamanho * log2(pool)
    const entropia = tamanho * Math.log2(pool.length);

    // Exibe quantos dias levaria para quebrar (100 milhões tentativas/s)
    textoEntropia.textContent =
        'Um computador pode levar até ' +
        Math.floor(2 ** entropia / (100e6 * 60 * 60 * 24)) +
        ' dias para descobrir essa senha.';

    atualizarForca(entropia);
}

// --- Atualiza a barra de força da senha ---
function atualizarForca(entropia) {
    let porcentagem = 0;
    let cor         = 'red';
    let texto       = '-';

    if (entropia === 0) {
        porcentagem = 0;
        cor         = 'red';
        texto       = '-';
    } else if (entropia < 28) {
        porcentagem = 15;
        cor         = 'red';
        texto       = 'Muito Fraca';
    } else if (entropia < 36) {
        porcentagem = 35;
        cor         = 'orange';
        texto       = 'Fraca';
    } else if (entropia < 60) {
        porcentagem = 60;
        cor         = 'yellow';
        texto       = 'Média';
    } else if (entropia < 80) {
        porcentagem = 80;
        cor         = 'lightgreen';
        texto       = 'Forte';
    } else {
        porcentagem = 100;
        cor         = 'green';
        texto       = 'Muito Forte';
    }

    barraProgresso.style.width           = porcentagem + '%';
    barraProgresso.style.backgroundColor = cor;
    textoForca.textContent               = texto;
}

// --- Botões + e - ---
btnAumentar.addEventListener('click', function () {
    if (parseInt(numCaracteres.value) < 64) {
        numCaracteres.value = parseInt(numCaracteres.value) + 1;
        gerarSenha();
    }
});

btnDiminuir.addEventListener('click', function () {
    if (parseInt(numCaracteres.value) > 1) {
        numCaracteres.value = parseInt(numCaracteres.value) - 1;
        gerarSenha();
    }
});

// --- Botão Gerar Senha ---
btnGerar.addEventListener('click', gerarSenha);

// --- Checkboxes atualizam a senha automaticamente ---
chkMaiusculas.addEventListener('change', gerarSenha);
chkMinusculas.addEventListener('change', gerarSenha);
chkNumeros.addEventListener('change', gerarSenha);
chkEspeciais.addEventListener('change', gerarSenha);

// --- Botão Copiar ---
btnCopiar.addEventListener('click', function () {
    const texto = senhaGerada.textContent;
    navigator.clipboard.writeText(texto);
    btnCopiar.textContent = 'Copiado!';
    setTimeout(function () {
        btnCopiar.textContent = 'Copiar';
    }, 1500);
});

// --- Gera uma senha ao abrir a página ---
gerarSenha();
