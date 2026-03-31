let nomeUsuario = "";
let avatarUrl = "";
let fotoUpload = null;
let pontos = 0;
let indicePergunta = 0;

const bancoDados = [
    { q: "Qual símbolo é usado para atribuir um valor a uma variável?", a: [":", "=", "=="], c: 1 },
    { q: "Para que serve a estrutura 'if' no JavaScript?", a: ["Repetir código", "Somar números", "Tomar decisões"], c: 2 },
    { q: "Como representamos um 'Array' (lista) no código?", a: ["{ }", "[ ]", "( )"], c: 1 },
    { q: "O que o operador '++' faz com uma variável numérica?", a: ["Diminui 1", "Multiplica por 2", "Aumenta 1"], c: 2 },
    { q: "Qual comando exibe um alerta pop-up no navegador?", a: ["alert()", "console.log()", "push()"], c: 0 },
    { q: "No JavaScript, o que é uma 'Function'?", a: ["Um erro", "Bloco reutilizável", "Uma cor"], c: 1 },
    { q: "Qual tag HTML é usada para inserir o código JavaScript?", a: ["<style>", "<javascript>", "<script>"], c: 2 }
];

// Seleção de Avatar
document.querySelectorAll('.char-option').forEach(el => {
    el.onclick = () => {
        document.querySelectorAll('.char-option').forEach(opt => opt.classList.remove('selected'));
        el.classList.add('selected');
        avatarUrl = el.dataset.url;
        fotoUpload = null;
        document.getElementById('input-foto').value = "";
    };
});

// Upload de Foto
document.getElementById('input-foto').onchange = (e) => {
    const file = e.target.files[0];
    if (file) {
        fotoUpload = URL.createObjectURL(file);
        document.querySelectorAll('.char-option').forEach(opt => opt.classList.remove('selected'));
        avatarUrl = "";
    }
};

function iniciarJogo() {
    nomeUsuario = document.getElementById('input-nome').value;
    if (!nomeUsuario) {
        alert("Por favor, digite seu nome!");
        return;
    }

    let imagemFinal = "";
    if (fotoUpload) {
        imagemFinal = fotoUpload;
    } else if (avatarUrl) {
        imagemFinal = avatarUrl;
    } else {
        imagemFinal = "https://cdn-icons-png.flaticon.com/512/149/149071.png";
    }

    // if (avatarUrl == "") {
    //     imagemFinal = "https://cdn-icons-png.flaticon.com/512/149/149071.png";
    // } else if (fotoUpload) {
    //     imagemFinal = fotoUpload;
    // } else {
    //     imagemFinal = avatarUrl;
    // }

    pontos = 0;
    indicePergunta = 0;
    document.getElementById('display-pts').innerText = "0";
    document.getElementById('display-nome').innerText = nomeUsuario;

    const preview = document.getElementById('avatar-preview');
    preview.style.backgroundImage = `url(${imagemFinal})`;

    trocarTela('screen-quiz');
    montarPergunta();
}

function montarPergunta() {
    if (indicePergunta >= bancoDados.length) {
        salvarERanking();
        return;
    }
    const p = bancoDados[indicePergunta];
    document.getElementById('question-text').innerText = p.q;
    const box = document.getElementById('answer-options');
    box.innerHTML = "";

    p.a.forEach((txt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'btn-answer';
        btn.innerText = txt;
        btn.onclick = () => {
            const botoes = document.querySelectorAll('.btn-answer');
            botoes.forEach(b => b.style.pointerEvents = 'none');

            if (idx === p.c) {
                btn.classList.add('correct');
                pontos += 100;
                document.getElementById('display-pts').innerText = pontos;
            } else {
                btn.classList.add('wrong');
                botoes[p.c].classList.add('correct');
            }

            setTimeout(() => {
                indicePergunta++;
                montarPergunta();
            }, 1000);
        };
        box.appendChild(btn);
    });
}

function salvarERanking() {
    let ranking = JSON.parse(localStorage.getItem('rankSenac')) || [];
    ranking.push({ nome: nomeUsuario, score: pontos });
    ranking.sort((a, b) => b.score - a.score);
    localStorage.setItem('rankSenac', JSON.stringify(ranking));

    const tbody = document.getElementById('ranking-body');
    tbody.innerHTML = ranking.map((j, i) => `
    <tr class="${j.nome === nomeUsuario && j.score === pontos ? 'current-player' : ''}">
      <td>${i + 1}º</td>
      <td>${j.nome}</td>
      <td>${j.score}</td>
    </tr>
  `).join('');

    document.getElementById('feedback-final').innerText = `${nomeUsuario}, você fez ${pontos} pontos!`;
    trocarTela('screen-result');
}

function novoJogador() {
    document.getElementById('input-nome').value = "";
    document.getElementById('input-foto').value = "";
    document.querySelectorAll('.char-option').forEach(opt => opt.classList.remove('selected'));
    fotoUpload = null;
    avatarUrl = "";
    trocarTela('screen-login');
}

function trocarTela(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function limparRanking() {
    if (confirm("Apagar todos os nomes do ranking?")) {
        localStorage.removeItem('rankSenac');
        location.reload();
    }
}

