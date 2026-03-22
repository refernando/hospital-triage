# Hospital Triage

Aplicacao full stack para gerenciamento de triagem hospitalar.

- Frontend: Angular 21 + PrimeNG + Tailwind CSS
- Backend: ASP.NET Core Web API (.NET 10) + Entity Framework Core + SQL Server

## Estrutura do projeto

```text
hospital-triage/
  client/   # Aplicacao Angular
  server/   # Solucao .NET (API + camadas Application/Domain/Infrastructure)
```

## Tecnologias utilizadas

### Frontend

- Angular 21
- TypeScript
- PrimeNG e PrimeIcons
- Tailwind CSS 4
- RxJS

### Backend

- ASP.NET Core Web API (.NET 10)
- Entity Framework Core 10
- SQL Server
- Scalar/OpenAPI (documentacao de API em ambiente de desenvolvimento)

## Pre-requisitos

Instale as ferramentas abaixo antes de executar:

- Node.js 20+
- npm 11+
- .NET SDK 10
- dotnet-ef (`dotnet tool install --global dotnet-ef`)
- SQL Server (ex.: SQL Server Express)

## Configuracao de banco de dados

A API usa SQL Server e a string de conexao de desenvolvimento esta em:

- `server/src/HospitalTriage.API/appsettings.Development.json`

Valor atual:

```json
"DefaultConnection": "server=localhost\\SQLEXPRESS; database=HospitalTriage; trusted_connection=true; trustservercertificate=true;"
```

Se necessario, ajuste o servidor/credenciais para o seu ambiente.

## Como instalar e rodar

### 1) Backend

No terminal, a partir da pasta `hospital-triage/server`:

```bash
dotnet restore .\HospitalTriage.slnx
dotnet build .\HospitalTriage.slnx
```

Criar/atualizar o banco de dados (obrigatorio):

```bash
dotnet ef database update --project .\src\HospitalTriage.Infrastructure\HospitalTriage.Infrastructure.csproj --startup-project .\src\HospitalTriage.API\HospitalTriage.API.csproj
```

Executar a API:

```bash
dotnet run --project .\src\HospitalTriage.API\HospitalTriage.API.csproj
```

A API roda em desenvolvimento em:

- http://localhost:5172

### 2) Frontend

No terminal, a partir da pasta `hospital-triage/client`:

```bash
npm install
npm start
```

A aplicacao Angular roda em:

- http://localhost:4200

O frontend usa proxy para encaminhar chamadas de `/api` para:

- http://localhost:5172

## Fluxo recomendado de execucao

1. Restaure e compile o backend em `server`.
2. Rode `dotnet ef database update` para criar/atualizar o banco.
3. Inicie a API.
4. Inicie o frontend em `client`.
5. Acesse http://localhost:4200.

## Observacoes

- Em ambiente de desenvolvimento, a API expoe OpenAPI/Scalar: http://localhost:5172/scalar
- Se o frontend nao conseguir acessar a API, verifique se:
  - a API esta rodando na porta 5172;
  - o arquivo `client/proxy.conf.json` aponta para `http://localhost:5172`.
