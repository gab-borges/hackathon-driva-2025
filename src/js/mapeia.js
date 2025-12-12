// Acessa todos os itens (linhas) da saída do nó PostgreSQL anterior.
// Cada 'item' é um objeto contendo as colunas da sua consulta SQL.
// No N8N, a saída de um nó anterior é acessada através de $input.all()
// para obter um array de itens. Se o nó anterior produz apenas um item,
// você poderia usar $input.item.json.nomeDaColuna.
// Como o PostgreSQL retorna várias linhas, usamos $input.all().
const postgresOutput = $input.all();

// Array que irá armazenar os dados formatados para o Google Sheets.
const outputData = [];

// Opcional: Adicionar um cabeçalho para as colunas na primeira linha da planilha.
// Remova ou comente esta parte se sua planilha já tiver cabeçalhos ou se não quiser um.
outputData.push({
    ColunaA: "Raiz CNPJ",
    ColunaB: "Tipo Carroceria Mais Comum",
    ColunaC: "Segmento Mais Comum",
    ColunaD: "Total Frota Identificada"
});


// Itera sobre cada registro (linha) que veio do nó PostgreSQL
for (const item of postgresOutput) {
    // Cria um novo objeto para cada linha, mapeando as colunas do PostgreSQL
    // para o formato "ColunaA", "ColunaB", "ColunaC", etc.,
    // que é o formato esperado pelo nó Google Sheets para append.
    outputData.push({
        ColunaA: item.json.raiz_cnpj,
        ColunaB: item.json.tipo_carroceria_mais_comum,
        ColunaC: item.json.segmento_mais_comum,
        ColunaD: item.json.total
    });
}

// Retorna o array de objetos formatados.
// Este será o JSON que o nó Google Sheets irá receber e adicionar à planilha.
return outputData;