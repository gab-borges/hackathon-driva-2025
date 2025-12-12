// Pega todos os itens
const items = $input.all();

// Filtra nulos e junta com vírgula: "12345, 67890, 11121"
// O filter(Boolean) remove zeros ou nulos indesejados se houver falha no passo anterior
const ids = items.map(i => i.json.raiz_cnpj_calculado).filter(Boolean).join(',');

return [{
  json: {
    // Se por acaso não tiver nenhum ID, mandamos '0' para o SQL não dar erro de sintaxe "IN ()"
    lista_cnpjs: ids || '0'
  }
}];