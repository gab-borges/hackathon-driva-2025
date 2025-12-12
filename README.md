# Driva Nexus Insights 🚀

> Solução de Enriquecimento de Leads com Inteligência Artificial e Dados Proprietários.

![n8n](https://img.shields.io/badge/Orchestrator-n8n-red)
![Gemini](https://img.shields.io/badge/AI-Gemini%20Flash-blue)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791)

## 📋 Sobre o Projeto

O **Driva Nexus Insights** é uma solução desenvolvida para o **Hackathon Driva 2025**, focada em transformar listas de leads comuns em inteligência competitiva.

O projeto ataca o problema de dados fragmentados e insights limitados. Utilizando orquestração via n8n, integramos dados proprietários do banco de dados da Driva (focados em Frotas) com a capacidade analítica do **Google Gemini**, entregando listas enriquecidas com segmentação detalhada, tendências e recomendações acionáveis.

### 🎯 Desafio do Hackathon

Este projeto endereça o **Objetivo 2: Evoluir produtos com jornada unificada e encantar clientes com IA**, criando um diferencial competitivo através de insights aprimorados.

---

## ⚙️ Arquitetura da Solução

O fluxo automatizado conecta múltiplas fontes de dados para gerar o enriquecimento:

![Arquitetura da Solução](docs/architecture.png)

1. **Entrada (Google Sheets):** Leitura de planilhas contendo CNPJs brutos.
2. **Enriquecimento Proprietário (PostgreSQL):**
   - Extração e tratamento de CNPJs (Cálculo de Raiz).
   - Consulta SQL complexa para identificar perfil de frota (Moda de carroceria e segmento).
3. **Inteligência Artificial (Gemini AI):**
   - Análise profunda de CNAEs, Faturamento e Capital Social.
   - Geração de **JSON Estruturado** com tendências de mercado e SWOT simplificado.
4. **Saída:** Escrita automática dos insights em novas abas na planilha do cliente.

---

## 🗂️ Estrutura do Projeto

A organização do repositório reflete a arquitetura lógica da solução desenvolvida no n8n:

```text
driva-nexus-insights/
│
├── 📄 README.md                      # Documentação oficial do projeto
├── 📂 workflow/
│   └── ⚙️ driva-nexus-insights.json   # Arquivo JSON do fluxo completo (Importável no n8n)
├── 📂 src/
│   ├── 📂 js/                        # Scripts JavaScript utilizados nos nós de função (Code Nodes)
│   └── 📂 sql/                       # Query SQL utilizada para análise de frotas
└── 📂 docs/
    ├── 🧠 system_prompt.txt          # Prompt de Sistema utilizado na Chain do Gemini
    └── 📐 architecture.png           # Diagrama visual da arquitetura
```

---

## 🛠️ Tecnologias Utilizadas

* **n8n:** Orquestração do fluxo de trabalho e manipulação de JSON.
* **Google Gemini (PaLM API):** LLM utilizado para categorização e geração de insights estratégicos.
* **PostgreSQL:** Consulta direta à base de dados de veículos/frotas para enriquecimento factual.
* **Google Drive/Sheets API:** Interface de entrada e saída dos dados.

---

## 🚀 Como Executar

### Pré-requisitos
* Uma instância do **n8n** rodando (local ou nuvem).
* Credenciais configuradas no n8n para:
  - Google Cloud (Sheets/Drive API).
  - Google Gemini (API Key).
  - PostgreSQL (Acesso de leitura ao banco `veiculos`).

### Instalação
1. Clone este repositório:
    ```bash
    git clone https://github.com/gab-borges/driva-nexus-insights.git
    ```
2. No n8n, crie um novo workflow.
3. Vá em **Import from File** e selecione o arquivo `workflow/driva-nexus-insights.json`.
4. Ajuste as credenciais nos nós de autenticação.
5. Coloque no seu Google Sheets um xlsx padrão exportado do Hub Driva, e crie uma nova aba Insights.
6. Rode o workflow, os insights serão gerados na aba Insights.

---

## 🧠 Destaques Técnicos

### 1. Engenharia de Prompt
Utilizamos um *System Prompt* robusto para forçar o Gemini a atuar como um Analista de Negócios de alto nível, garantindo que a saída seja estritamente um JSON válido para processamento sistêmico.

*O prompt completo pode ser visto em `docs/system_prompt.txt`.*

### 2. Análise de Frotas via SQL
Ao invés de apenas trazer dados brutos, realizamos agregações estatísticas diretamente no banco para identificar o perfil predominante da frota da empresa:

```sql
SELECT
    vp.raiz_cnpj,
    MODE() WITHIN GROUP (ORDER BY vn.tipo_carroceria_desc) AS tipo_carroceria_mais_comum,
    MODE() WITHIN GROUP (ORDER BY vn.segmento) AS segmento_mais_comum,
    COUNT(*) as total_frota_identificada
FROM veiculos.placas_vinculadas vp
```

## 📊 Resultados Esperados

* **Listas mais robustas:** Enriquecimento com volume maior e mais relevante de dados.
* **Otimização de Processos:** Redução do esforço manual de analistas de CS/IM.
* **Inteligência de Mercado:** Identificação automática de Top 3 setores, faixas de faturamento e recomendações de ação.

---

## 👥 Equipe

* **Gabriel Caballero**
* **Leonardo Severo**

---

*Projeto desenvolvido durante o Hackathon Driva 2025.*
