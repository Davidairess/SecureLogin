const loginArea = document.getElementById("loginArea");
const cadastroArea = document.getElementById("cadastroArea");
const dashboardArea = document.getElementById("dashboardArea");
const recuperacaoArea = document.getElementById("recuperacaoArea");

function mostrarCadastro() {
  loginArea.classList.add("hidden");
  cadastroArea.classList.remove("hidden");
  dashboardArea.classList.add("hidden");
  recuperacaoArea.classList.add("hidden");
}

function mostrarLogin() {
  loginArea.classList.remove("hidden");
  cadastroArea.classList.add("hidden");
  dashboardArea.classList.add("hidden");
  recuperacaoArea.classList.add("hidden");
}

function mostrarRecuperacao() {
  loginArea.classList.add("hidden");
  cadastroArea.classList.add("hidden");
  dashboardArea.classList.add("hidden");
  recuperacaoArea.classList.remove("hidden");
}

function mostrarDashboard() {
  loginArea.classList.add("hidden");
  cadastroArea.classList.add("hidden");
  recuperacaoArea.classList.add("hidden");
  dashboardArea.classList.remove("hidden");
}

function cadastrar() {
  const nome = document.getElementById("cadastroNome").value.trim();
  const email = document.getElementById("cadastroEmail").value.trim();
  const senha = document.getElementById("cadastroSenha").value.trim();
  const mensagem = document.getElementById("mensagemCadastro");

  if (!nome || !email || !senha) {
    mensagem.innerText = "Preencha todos os campos.";
    mensagem.style.color = "red";
    return;
  }

  const usuario = {
    nome,
    email,
    senha,
    dataCadastro: new Date().toLocaleDateString("pt-BR")
  };

  localStorage.setItem("usuario", JSON.stringify(usuario));

  mensagem.innerText = "Cadastro realizado com sucesso!";
  mensagem.style.color = "green";

  setTimeout(() => {
    mostrarLogin();
  }, 1000);
}

function login() {
  const email = document.getElementById("loginEmail").value.trim();
  const senha = document.getElementById("loginSenha").value.trim();
  const mensagem = document.getElementById("mensagemLogin");
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario) {
    mensagem.innerText = "Nenhum usuário cadastrado.";
    mensagem.style.color = "red";
    return;
  }

  if (email === usuario.email && senha === usuario.senha) {
    const ultimoLogin = new Date().toLocaleString("pt-BR");

    localStorage.setItem("ultimoLogin", ultimoLogin);
    localStorage.setItem("logado", "true");

    carregarDashboard();
    mostrarDashboard();
  } else {
    mensagem.innerText = "E-mail ou senha incorretos.";
    mensagem.style.color = "red";
  }
}

function carregarDashboard() {
  const usuario = JSON.parse(localStorage.getItem("usuario"));
  const ultimoLogin = localStorage.getItem("ultimoLogin");

  document.getElementById("tituloDashboard").innerText =
    `Bem-vindo de volta, ${usuario.nome} 👋`;

  document.getElementById("usuarioLogado").innerText =
    "Login realizado com sucesso.";

  document.getElementById("dashNome").innerText = usuario.nome;
  document.getElementById("dashEmail").innerText = usuario.email;
  document.getElementById("dashCadastro").innerText = usuario.dataCadastro;
  document.getElementById("dashUltimoLogin").innerText =
    ultimoLogin || "Primeiro acesso";

  carregarFoto();
}

function sair() {
  localStorage.removeItem("logado");
  mostrarLogin();
}

function mostrarSenhaCadastro() {
  const campo = document.getElementById("cadastroSenha");
  campo.type = campo.type === "password" ? "text" : "password";
}

function mostrarSenhaLogin() {
  const campo = document.getElementById("loginSenha");
  campo.type = campo.type === "password" ? "text" : "password";
}

function alterarSenha() {
  const email = document.getElementById("recuperarEmail").value.trim();
  const novaSenha = document.getElementById("novaSenha").value.trim();
  const confirmarSenha = document.getElementById("confirmarNovaSenha").value.trim();
  const mensagem = document.getElementById("mensagemRecuperacao");
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (!usuario || email !== usuario.email) {
    mensagem.innerText = "E-mail não encontrado.";
    mensagem.style.color = "red";
    return;
  }

  if (novaSenha.length < 6) {
    mensagem.innerText = "Senha deve ter pelo menos 6 caracteres.";
    mensagem.style.color = "red";
    return;
  }

  if (novaSenha !== confirmarSenha) {
    mensagem.innerText = "As senhas não coincidem.";
    mensagem.style.color = "red";
    return;
  }

  usuario.senha = novaSenha;
  localStorage.setItem("usuario", JSON.stringify(usuario));

  mensagem.innerText = "Senha alterada com sucesso!";
  mensagem.style.color = "green";

  setTimeout(() => {
    document.getElementById("recuperarEmail").value = "";
    document.getElementById("novaSenha").value = "";
    document.getElementById("confirmarNovaSenha").value = "";

    mostrarLogin();
  }, 2000);
}

function alterarSenhaLogado() {
  const senhaAtual = document.getElementById("senhaAtual").value.trim();
  const novaSenha = document.getElementById("novaSenhaDashboard").value.trim();
  const confirmarSenha = document.getElementById("confirmarSenhaDashboard").value.trim();
  const mensagem = document.getElementById("mensagemAlterarSenha");
  const usuario = JSON.parse(localStorage.getItem("usuario"));

  if (senhaAtual !== usuario.senha) {
    mensagem.innerText = "Senha atual incorreta.";
    mensagem.style.color = "red";
    return;
  }

  if (novaSenha.length < 6) {
    mensagem.innerText = "A nova senha precisa ter pelo menos 6 caracteres.";
    mensagem.style.color = "red";
    return;
  }

  if (novaSenha !== confirmarSenha) {
    mensagem.innerText = "As senhas não coincidem.";
    mensagem.style.color = "red";
    return;
  }

  usuario.senha = novaSenha;
  localStorage.setItem("usuario", JSON.stringify(usuario));

  mensagem.innerText = "✅ Senha alterada com sucesso!";
  mensagem.style.color = "green";

  setTimeout(() => {
    document.getElementById("senhaAtual").value = "";
    document.getElementById("novaSenhaDashboard").value = "";
    document.getElementById("confirmarSenhaDashboard").value = "";

    document.getElementById("areaSenha").classList.add("hidden");
  }, 1500);
}

function toggleSenha() {
  const area = document.getElementById("areaSenha");
  area.classList.toggle("hidden");
}

function alternarTema() {
  document.body.classList.toggle("light");

  const temaAtual = document.body.classList.contains("light") ? "light" : "dark";
  localStorage.setItem("tema", temaAtual);
}

function alterarFoto() {
  const arquivo = document.getElementById("fotoPerfil").files[0];

  if (!arquivo) return;

  const leitor = new FileReader();

  leitor.onload = function(e) {
    localStorage.setItem("fotoPerfil", e.target.result);
    carregarFoto();
  };

  leitor.readAsDataURL(arquivo);
}

function carregarFoto() {
  const foto = localStorage.getItem("fotoPerfil");

  if (foto) {
    document.getElementById("avatarPreview").innerHTML =
      `<img src="${foto}">`;
  }
}
function excluirConta() {
  const confirmar = confirm("Tem certeza que deseja excluir sua conta? Essa ação não poderá ser desfeita.");

  if (confirmar) {
    localStorage.clear();
    alert("Conta excluída com sucesso!");
    mostrarLogin();
  }
}

window.onload = function() {
  const tema = localStorage.getItem("tema");

  if (tema === "light") {
    document.body.classList.add("light");
  }

  const logado = localStorage.getItem("logado");

  if (logado === "true") {
    carregarDashboard();
    mostrarDashboard();
  }
};