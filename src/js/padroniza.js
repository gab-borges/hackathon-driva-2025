const results = $input.all().map(item => {
  // Garante que é string
  let cnpjTexto = item.json['CNPJ'].toString();
  
  // Se o CNPJ tiver menos de 14 dígitos, adiciona zeros à esquerda (pad)
  // Ex: 4308849000188 vira 04308849000188
  cnpjTexto = cnpjTexto.padStart(14, '0');

  // Agora pega os 8 primeiros caracteres corretos
  const raiz = cnpjTexto.substring(0, 8);

  return {
    json: {
      ...item.json,
      // Converte para Inteiro para bater com o banco (int4)
      raiz_cnpj_calculado: parseInt(raiz, 10) 
    }
  };
});

return results;