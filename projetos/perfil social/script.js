function verificar() {
  var data = new Date();
  var ano = data.getFullYear();
  var fano = document.getElementById('txtano');
  var res = document.getElementById('res');

  if (fano.value.length == 0 || Number(fano.value) > ano) {
    res.textContent = '[ERRO] Verifique os dados!';
    res.classList.add("erro");
    return;
  }

  var fsex = document.getElementsByName('radsex');
  var idade = ano - Number(fano.value);
  var genero = '';

  for (var i = 0; i < fsex.length; i++) {
    if (fsex[i].checked) {
      genero = fsex[i].id;
      break;
    }
  }

  var texto = `Sua idade é ${idade} anos. `;

  if (idade < 10) {
    texto += genero === 'masc' ? 'Você é um menino.' : 'Você é uma menina.';
  } else if (idade < 21) {
    texto += genero === 'masc' ? 'Você é um jovem.' : 'Você é uma jovem.';
  } else if (idade < 50) {
    texto += genero === 'masc' ? 'Você é um adulto.' : 'Você é uma adulta.';
  } else {
    texto += genero === 'masc' ? 'Você é um idoso.' : 'Você é uma idosa.';
  }

  res.textContent = texto;
  res.classList.remove("erro");
  res.classList.add("sucesso");
}