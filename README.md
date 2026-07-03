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

## Arquitetura na Azure

Diagrama lógico dos componentes necessários para hospedar este sistema em produção na Azure.

```
┌─────────────────────────────────────────────────────────────────┐
│  Usuário (navegador)                                            │
└───────────────────────────┬─────────────────────────────────────┘
                            │ HTTPS
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│  Azure Front Door                                               │
│  WAF + CDN + roteamento global                                  │
└───────────────────────────┬─────────────────────────────────────┘
                            │
               ┌────────────┴────────────┐
               ▼                         ▼
┌──────────────────────┐   ┌──────────────────────────────────────┐
│  Azure Static        │   │  Azure App Service (.NET 9)          │
│  Web Apps            │   │  API REST — lógica de pagamentos      │
│  (frontend HTML/CSS) │   │  Managed Identity habilitada          │
└──────────────────────┘   └──────────┬───────────────────────────┘
                                      │
               ┌──────────────────────┼──────────────────────┐
               ▼                      ▼                       ▼
┌──────────────────────┐  ┌───────────────────────┐  ┌───────────────────┐
│  Azure SQL Database  │  │  Azure Key Vault       │  │  Azure Service    │
│  (dados de           │  │  secrets, conn strings  │  │  Bus              │
│   pagamentos)        │  │  e certificados         │  │  fila de eventos  │
└──────────────────────┘  └───────────────────────┘  └───────────────────┘
                                      │
                                      ▼
                         ┌───────────────────────┐
                         │  Azure Monitor         │
                         │  + Application Insights│
                         │  logs, métricas,       │
                         │  tracing distribuído   │
                         └───────────────────────┘
```

### Serviços e responsabilidades

| Serviço Azure | Função |
|---|---|
| Azure Front Door | Ponto de entrada global, WAF, CDN e terminação TLS |
| Azure Static Web Apps | Hospedagem do frontend estático (HTML/CSS/JS) |
| Azure App Service | Runtime da API .NET — processa e valida pagamentos |
| Azure SQL Database | Persistência dos dados de pagamentos com backup automático |
| Azure Key Vault | Armazenamento seguro de secrets e connection strings |
| Azure Managed Identity | Autenticação sem credenciais em código entre os serviços |
| Azure Service Bus | Fila de eventos para processamento assíncrono de pagamentos |
| Azure Monitor + App Insights | Logs estruturados, métricas, alertas e tracing end-to-end |
| Azure DevOps / GitHub Actions | Pipeline de CI/CD para build, testes e deploy |

### Decisões de segurança

- Toda comunicação interna via **VNet Integration** — App Service e SQL sem exposição pública
- Acesso ao banco exclusivamente via **Managed Identity** (sem connection string hardcoded)
- Secrets gerenciados no **Key Vault** com rotação automática
- **WAF** no Front Door com regras OWASP para proteção contra injeção e XSS

## Como executar

Abra o arquivo `index.html` diretamente no navegador. Não há dependências externas ou etapa de build.

## Estrutura

```
├── index.html   # Estrutura das telas
├── style.css    # Estilos
└── app.js       # Lógica de registro e exibição de pagamentos
```
