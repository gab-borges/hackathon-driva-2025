SELECT
    vp.raiz_cnpj,
    MODE() WITHIN GROUP (ORDER BY vn.tipo_carroceria_desc) AS tipo_carroceria_mais_comum,
    MODE() WITHIN GROUP (ORDER BY vn.segmento) AS segmento_mais_comum,
    COUNT(*) as total_frota_identificada
FROM
    veiculos.placas_vinculadas vp
JOIN
    veiculos.nacional vn ON vp.placa_modelo_novo = vn.placa_modelo_novo
WHERE
    vp.raiz_cnpj IN ( {{ $json["lista_cnpjs"] }} )
GROUP BY
    vp.raiz_cnpj;
