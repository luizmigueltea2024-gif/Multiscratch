function exportarProjeto() {
  // Exemplo de conteúdo HTML5 do projeto
  const projeto =
`<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Meu Jogo MultiScratch</title>
</head>
<body>
  <h1>Meu Jogo MultiScratch</h1>
  <p>Seu jogo exportado! Edite este arquivo para criar seu próprio jogo.</p>
</body>
</html>`;

  // Cria um blob para download
  const blob = new Blob([projeto], {type: "text/html"});
  const url = URL.createObjectURL(blob);

  // Cria e clica no link para baixar
  const a = document.createElement("a");
  a.href = url;
  a.download = "meu-jogo.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

document.getElementById('exportacao-app').innerHTML = `
  <p>Exporte seu jogo para HTML5/Web:</p>
  <button onclick="exportarProjeto()">Exportar para HTML5</button>
  <p><em>Em breve: exportação para Android, PC, e consoles retro!</em></p>
`;
`;