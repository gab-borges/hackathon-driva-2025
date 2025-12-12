let rawText = $input.item.json.text;

// Limpeza de blocos de código markdown e espaços
rawText = rawText.trim(); 
// Correção: A condição deve verificar "```json" no início
if (rawText.startsWith('```json')) { 
    rawText = rawText.substring(7); 
}
// Correção: A condição deve verificar "```" no final
if (rawText.endsWith('```')) { 
    rawText = rawText.substring(0, rawText.length - 3); 
}
rawText = rawText.trim(); 

let geminiOutput;
try {
    // Tenta converter a string limpa em objeto JSON.
    geminiOutput = JSON.parse(rawText); 
} catch (error) {
    // Em caso de falha, registra o erro e interrompe o fluxo.
    console.error("ERRO DE PARSE: Falha ao analisar JSON do Gemini.", error.message);
    throw new Error("JSON inválido: " + rawText.substring(0, 100) + "...");
}

const outputData = [];

// === INÍCIO DA ORDEM SOLICITADA (5,6,7,8, NOVO, NOVO, 9,4,1,2,3) ===

// 1. TOP 3 CNAEs (originalmente 5)
outputData.push({ ColunaA: "" });
outputData.push({ ColunaA: "TOP 3 CNAEs:", ColunaB: "Descrição e Quantidade" });

geminiOutput.top_3_cnaes.forEach((cnae, index) => {
    outputData.push({
        ColunaA: `CNAE ${index + 1}: ${cnae.cnae}`,
        ColunaB: cnae.descricao,
        ColunaC: `Quantidade: ${cnae.quantidade_empresas}`
    });
});

// 2. TOP 3 FAIXAS DE FATURAMENTO (originalmente 6)
outputData.push({ ColunaA: "" });
outputData.push({ ColunaA: "TOP 3 FAIXAS DE FATURAMENTO:", ColunaB: "Detalhes" });

geminiOutput.top_3_faixas_faturamento.forEach((faixa, index) => {
    outputData.push({
        ColunaA: `Faixa ${index + 1}: ${faixa.faixa_faturamento}`,
        ColunaB: `Quantidade de Empresas: ${faixa.quantidade_empresas}`
    });
});

// 3. EMPRESA COM MAIOR FROTA (originalmente 7)
outputData.push({ ColunaA: "" });
outputData.push({ ColunaA: "EMPRESA COM MAIOR FROTA:", ColunaB: "Detalhes" });

outputData.push({
    ColunaA: "Empresa:",
    ColunaB: geminiOutput.empresa_maior_frota.nome_empresa,
    ColunaC: `Frota: ${geminiOutput.empresa_maior_frota.tamanho_frota}`
});
outputData.push({
    ColunaA: "CNAE Principal:",
    ColunaB: geminiOutput.empresa_maior_frota.cnae_principal,
    ColunaC: `Estado: ${geminiOutput.empresa_maior_frota.estado}`
});

// 4. EMPRESA COM MENOR FROTA (originalmente 8)
outputData.push({ ColunaA: "" });
outputData.push({ ColunaA: "EMPRESA COM MENOR FROTA:", ColunaB: "Detalhes" });

outputData.push({
    ColunaA: "Empresa:",
    ColunaB: geminiOutput.empresa_menor_frota.nome_empresa,
    ColunaC: `Frota: ${geminiOutput.empresa_menor_frota.tamanho_frota}`
});
outputData.push({
    ColunaA: "CNAE Principal:",
    ColunaB: geminiOutput.empresa_menor_frota.cnae_principal,
    ColunaC: `Estado: ${geminiOutput.empresa_menor_frota.estado}`
});

// === NOVOS ITENS DE FROTA (INSERIDOS AQUI) ===

// 5. TOP 3 TIPOS DE CARROCERIA (NOVO)
outputData.push({ ColunaA: "" });
outputData.push({ ColunaA: "TOP 3 TIPOS DE CARROCERIA:", ColunaB: "Detalhes" });

if (geminiOutput.top_3_tipos_carroceria) {
    geminiOutput.top_3_tipos_carroceria.forEach((carroceria, index) => {
        outputData.push({
            ColunaA: `Carroceria ${index + 1}: ${carroceria.carroceria}`,
            ColunaB: `Quantidade de Veículos: ${carroceria.quantidade_veiculos}`
        });
    });
} else {
    outputData.push({ ColunaA: "Dados de Carroceria não disponíveis no output JSON." });
}

// 6. TOP 3 SEGMENTOS DE VEÍCULOS (NOVO)
outputData.push({ ColunaA: "" });
outputData.push({ ColunaA: "TOP 3 SEGMENTOS DE VEÍCULOS:", ColunaB: "Detalhes" });

if (geminiOutput.top_3_segmentos_veiculos) {
    geminiOutput.top_3_segmentos_veiculos.forEach((segmento, index) => {
        outputData.push({
            ColunaA: `Segmento ${index + 1}: ${segmento.segmento}`,
            ColunaB: `Quantidade de Veículos: ${segmento.quantidade_veiculos}`
        });
    });
} else {
    outputData.push({ ColunaA: "Dados de Segmentos não disponíveis no output JSON." });
}

// === FIM DOS NOVOS ITENS ===

// 7. TOP 3 ESTADOS (originalmente 9)
outputData.push({ ColunaA: "" });
outputData.push({ ColunaA: "TOP 3 ESTADOS:", ColunaB: "Detalhes" });

geminiOutput.top_3_estados.forEach((estado, index) => {
    outputData.push({
        ColunaA: `Estado ${index + 1}: ${estado.estado}`,
        ColunaB: `Quantidade de Empresas: ${estado.quantidade_empresas}`
    });
});

// 8. RECOMENDAÇÕES DE AÇÃO (originalmente 4)
outputData.push({ ColunaA: "" }); 
outputData.push({ ColunaA: "RECOMENDAÇÕES DE AÇÃO:", ColunaB: "Ação Prática" });

geminiOutput.recomendacoes_acao.forEach((recomendacao, index) => {
    outputData.push({ 
        ColunaA: `Recomendação ${index + 1}:`,
        ColunaB: recomendacao
    });
});

// 9. RELATÓRIO DE ANÁLISE ESTRATÉGICA (Cabeçalho) (originalmente 1)
outputData.push({ ColunaA: "" }); // Adicionado para espaçar visualmente
outputData.push({ 
    ColunaA: "RELATÓRIO DE ANÁLISE ESTRATÉGICA", 
    ColunaB: "Data da Análise:", 
    ColunaC: geminiOutput.data_analise 
});

// 10. RESUMO EXECUTIVO (originalmente 2)
outputData.push({ ColunaA: "" }); 
outputData.push({ ColunaA: "RESUMO EXECUTIVO:", ColunaB: geminiOutput.resumo_executivo });

// 11. PRINCIPAIS TENDÊNCIAS (originalmente 3)
outputData.push({ ColunaA: "" }); 
outputData.push({ ColunaA: "PRINCIPAIS TENDÊNCIAS:", ColunaB: "Detalhes da Descoberta" });

geminiOutput.principais_tendencias.forEach((tendencia, index) => {
    // Tenta separar a chave do valor (ex: "Tendência 1 (ICP Dominante): ...")
    const partes = tendencia.split(':');
    const chave = partes[0] + ":";
    const valor = partes.slice(1).join(':').trim();
    
    outputData.push({ 
        ColunaA: chave, 
        ColunaB: valor 
    });
});

// Retorna o array de objetos para o n8n
return outputData;

// === FIM DA ORDEM SOLICITADA ===

// Retorna o array de objetos formatados.
// Este será o JSON que o nó Google Sheets irá ler.
return outputData;