# Commit message quality

Weak messages are those shorter than 8 characters or matching generic messages such as `fix`, `update`, `change`, `changes`, `wip`, or `test`.

|author_email|total_commits|descriptive|weak|descriptive_%|weak_%|
|---|---:|---:|---:|---:|---:|
|1241038@isep.ipp.pt|4|4|0|100.0|0.0|
|1241072@isep.ipp.pt|2|2|0|100.0|0.0|
|1241146@isep.ipp.pt|3|2|1|66.7|33.3|
|1241173@isep.ipp.pt|6|6|0|100.0|0.0|
|1241734@isep.ipp.pt|3|3|0|100.0|0.0|
|1241854@isep.ipp.pt|4|4|0|100.0|0.0|

## Sample messages

### 1241038@isep.ipp.pt

- `fb73fe7` [descriptive] Implementação US012 (+ pequena correção US014)
- `12bf4b7` [descriptive] Implementação US011 (+correções minor)
- `cef6a41` [descriptive] Update CATALOGO_BE.http
- `0a3c0cc` [descriptive] Implementação US010

### 1241072@isep.ipp.pt

- `baabb52` [descriptive] Desenvolvi o US017, utilizador sem login consegue pesquisar...
- `1fe9c8c` [descriptive] Desenvolvi o US016. O curador já consegue aprovar ou rejeitar as publicações submetidas.

### 1241146@isep.ipp.pt

- `96e9782` [weak] US016
- `1a6ca64` [descriptive] US014 finalizado
- `7e569a4` [descriptive] Desenvolvimento do US013

### 1241173@isep.ipp.pt

- `34fd67d` [descriptive] feat(publicacoes): US009 obter metadados pelo ISBN na Open Library
- `6f9c5ed` [descriptive] feat(autores): US008 pesquisar e registar autores
- `f947853` [descriptive] feat(editora): US007 registar editora
- `9f79b0f` [descriptive] feat(editora): adiciona modelo Publisher, DTOs, exceções e validador de NIPC
- `aee86b1` [descriptive] chore: estrutura CATALOGO_BE (ASP.NET Web API, net9.0)

### 1241734@isep.ipp.pt

- `a9b3a78` [descriptive] feat(generos): US003 registar, alterar e eliminar géneros
- `989b7da` [descriptive] feat(tipos-publicacao): US002 alterar e inativar tipo de publicação
- `53a579e` [descriptive] feat(tipos-publicacao): US001 registar tipo de publicação

### 1241854@isep.ipp.pt

- `0aabd9c` [descriptive] Algumas mensagens que eram imprimidas estavam em inglês, então estive a corrigir isso
- `40590d4` [descriptive] acabei o meu US006 - consultar planos de subscrição ativos (GET) e dei fiz num problema que tínhamos no ficheiro subscriptionPlanRepository
- `85c246f` [descriptive] acabei o US005 - alterar e inativar plano de subscrição (PUT e PATCH) com as mesmas validações da US004
- `96012bb` [descriptive] fiz o US004 - registar plano de subscrição, criei desde o modelo SubscriptionPlan, DTOs, repositório, serviço ao controller (GET e POST api/SubscriptionPlans), tive em atencao as validações: código único, preço, duração, máximo de publicações e tipos de publicação ativos e no Program.cs, removi o UseSqlServer para usar só a base de dados em memória

