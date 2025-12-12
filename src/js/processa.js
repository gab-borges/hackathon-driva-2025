// Obtém todas as entradas do nó anterior (Get Rows)
const inputs = $input.all();

// Verifica se há dados disponíveis
if (!inputs.length) {
  throw new Error('O nó anterior não retornou nenhuma linha.');
}

// Extrai as linhas do Get Rows (todas as linhas devem estar no formato JSON)
const linhas = inputs.map(input => input.json);

// Gera uma string formatada com base nas entradas das linhas
let stringParaGemini = `--- Dados de TODAS AS EMPRESAS ---\n\n`;

// Itera sobre cada linha extraída e adiciona ao string final
linhas.forEach((linha, index) => {
  stringParaGemini += `--- Empresa ${index + 1} ---\n`;
  stringParaGemini += `${JSON.stringify(linha, null, 2)}\n\n`;
});

// Retorna a string final como saída do nó
return [{ json: { combined_data_string: stringParaGemini } }];