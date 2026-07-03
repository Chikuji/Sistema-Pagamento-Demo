# Sistema de Pagamento — Demo

Sistema web simples de registro de pagamentos, desenvolvido como demonstração para análise de arquitetura (RX).

## Tecnologias utilizadas

| Camada | Tecnologia | Versão |
|---|---|---|
| Frontend | HTML5 | — |
| Estilo | CSS3 (vanilla) | — |
| Lógica client-side | JavaScript (ES6+, vanilla) | — |
| Runtime de backend | .NET | 6 |
| Hospedagem | Azure App Service | — |
| Banco de dados | Azure SQL Database | SQL Server 2019 |
| Autenticação | Connection string hardcoded | — |
| Integração externa | Troca de arquivos CSV via FTP | — |
| Observabilidade | Nenhuma (sem logs, métricas ou tracing) | — |

## Funcionalidades

- Registro de pagamentos (Pix, Cartão de Crédito, Boleto)
- Histórico de pagamentos em tabela
- Cálculo do total acumulado

## Como executar

Abra o arquivo `index.html` diretamente no navegador. Não há dependências externas ou etapa de build.

## Estrutura

```
├── index.html   # Estrutura das telas
├── style.css    # Estilos
└── app.js       # Lógica de registro e exibição de pagamentos
```
