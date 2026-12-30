# Dog-Ear

Plataforma de leitura digital — projeto de Sistemas de Informação 2 (SINF2).

## Aplicações

| Aplicação | Tecnologia | Base de dados | Porta (local) |
|-----------|-----------|---------------|---------------|
| `CATALOGO_BE` | ASP.NET (C#, .NET) | MySQL (Clever Cloud) | 5059 |
| `LEITURA_BE` | Node.js (Express) | MongoDB Atlas | 8080 |
| `DOGEAR_FE` | Angular | — | (ainda não existe no repositório) |

As duas APIs comunicam entre si: a `LEITURA_BE` consulta o catálogo (publicações, planos, tipos) e o
`CATALOGO_BE` consulta a `LEITURA_BE` (bibliotecas pessoais, avaliações, subscrição ativa). Por isso,
**as duas têm de estar a correr** para que todas as funcionalidades funcionem.

## CATALOGO_BE

Requisitos: SDK do .NET (versão em `global.json`) e acesso à base de dados MySQL.

1. A connection string não está no repositório; guarda-a nos *user-secrets*:

   ```bash
   cd CATALOGO_BE
   dotnet user-secrets set "ConnectionStrings:CatalogDb" "Server=<host>;Port=3306;Database=<db>;User=<user>;Password=<password>"
   ```

2. Segredo dos tokens JWT (US056/US057); tem de ser **igual** ao `JWT_SECRET` do `.env` da `LEITURA_BE` (mínimo 32 caracteres):

   ```bash
   dotnet user-secrets set "Jwt:Key" "<o mesmo segredo do JWT_SECRET>"
   ```

3. (Opcional) URL da `LEITURA_BE`; por omissão é `http://localhost:8080/`:

   ```bash
   dotnet user-secrets set "LeituraBeUrl" "http://localhost:8080/"
   ```

4. Arranca a API (as migrações são aplicadas automaticamente no arranque):

   ```bash
   dotnet run --launch-profile http
   ```

   A API fica em `http://localhost:5059` e, em desenvolvimento, a documentação Swagger em `http://localhost:5059/swagger`.

Principais recursos: `api/PublicationTypes`, `api/Genres`, `api/SubscriptionPlans`, `api/Publishers`, `api/Authors`,
`api/Isbn`, `api/Publications`, `api/Curators` e `api/Catalog`.

Para criar uma nova migração depois de alterar o modelo: `dotnet tool restore` e `dotnet ef migrations add <Nome>`.

## LEITURA_BE

Requisitos: Node.js 20 ou superior (usa `--env-file`) e uma base de dados MongoDB Atlas.

1. Copia `.env.example` para `.env` e preenche os valores:

   | Variável | Descrição |
   |----------|-----------|
   | `MONGODB_URI` | connection string do MongoDB Atlas (inclui o nome da base de dados) |
   | `PORT` | porta da API (por omissão `8080`) |
   | `CATALOGO_BE_URL` | URL da `CATALOGO_BE` (ex.: `http://localhost:5059`) |
   | `JWT_SECRET` | segredo para assinar os tokens de sessão (o mesmo que `Jwt:Key` no `CATALOGO_BE`) |
   | `ADMIN_EMAIL` / `ADMIN_PASSWORD` | conta do administrador (login em `POST /api/auth/login`) |

2. Instala as dependências e arranca:

   ```bash
   cd LEITURA_BE
   npm install
   npm start
   ```

Autenticação (US056/US057): `POST /api/auth/login` com `{ email, password }` devolve `{ token, id, role, name }`.
Os pedidos protegidos levam o cabeçalho `Authorization: Bearer <token>` (o `DOGEAR_FE` junta-o automaticamente).

Os clientes HTTP para serviços externos ficam em `services/clients/` (um ficheiro por serviço, ex.: `catalogo-be.client.js`).

## Testes (Postman)

As coleções ficam em `LEITURA_BE/postman/` e `CATALOGO_BE/postman/` (uma por User Story, `USxxx.postman_collection.json`).
Importa-as no Postman, com as duas APIs a correr. As coleções criam os seus próprios dados (com nomes únicos) e
podem ser executadas várias vezes. Variável `baseUrl`: `http://localhost:5059` (CATALOGO_BE) ou `http://localhost:8080` (LEITURA_BE).
As coleções da `LEITURA_BE` que precisam do catálogo usam também a variável `catalogoUrl`.

## Equipa
- Rafael
- Luana
- Luís
- Carlos
- Inês
- João
