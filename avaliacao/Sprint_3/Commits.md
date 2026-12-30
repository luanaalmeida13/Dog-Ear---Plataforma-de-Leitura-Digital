# Commits by author
#### 1241038@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /DOGEAR_FE/src/app/Components/publication-submission/publication-submission.css   |   47 +
 /DOGEAR_FE/src/app/Components/publication-submission/publication-submission.html  |  207 +++++++
 /DOGEAR_FE/src/app/Components/publication-submission/publication-submission.ts    |  277 ++++++++++
 /DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.html                  |    3 
 /DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.ts                    |   13 
 /DOGEAR_FE/src/app/Models/publication.ts                                          |   26 
 /DOGEAR_FE/src/app/Services/publication.service.ts                                |   18 
 DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.html                   |    1 
 DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.ts                     |    1 
 DOGEAR_FE/src/app/app.routes.ts                                                   |    5 
 b/CATALOGO_BE/Models/DTO/Publication2detail_dto.cs                                |    3 
 b/CATALOGO_BE/Services/PublicationService.cs                                      |    3 
 b/DOGEAR_FE/src/app/Components/publication-submission/publication-submission.css  |    4 
 b/DOGEAR_FE/src/app/Components/publication-submission/publication-submission.html |   36 !
 b/DOGEAR_FE/src/app/Components/publication-submission/publication-submission.ts   |   69 ++
 b/DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.css                  |   12 
 b/DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.html                 |    1 
 b/DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.ts                   |    1 
 b/DOGEAR_FE/src/app/Components/publisher-publications/publisher-publications.css  |   51 +
 b/DOGEAR_FE/src/app/Components/publisher-publications/publisher-publications.html |   68 ++
 b/DOGEAR_FE/src/app/Components/publisher-publications/publisher-publications.ts   |  121 ++++
 b/DOGEAR_FE/src/app/Components/publisher-statistics/publisher-statistics.css      |  127 ++++
 b/DOGEAR_FE/src/app/Components/publisher-statistics/publisher-statistics.html     |   93 +++
 b/DOGEAR_FE/src/app/Components/publisher-statistics/publisher-statistics.ts       |   93 +++
 b/DOGEAR_FE/src/app/Models/author.ts                                              |    5 
 b/DOGEAR_FE/src/app/Models/change-request.ts                                      |    6 
 b/DOGEAR_FE/src/app/Models/genre.ts                                               |    6 
 b/DOGEAR_FE/src/app/Models/isbn-metadata.ts                                       |    8 
 b/DOGEAR_FE/src/app/Models/new-publication.ts                                     |   18 
 b/DOGEAR_FE/src/app/Models/publication-listing.ts                                 |    9 
 b/DOGEAR_FE/src/app/Models/publication-type-detail.ts                             |   10 
 b/DOGEAR_FE/src/app/Models/publication-type.ts                                    |    6 
 b/DOGEAR_FE/src/app/Models/publication.ts                                         |    4 
 b/DOGEAR_FE/src/app/Models/publisher-statistics.ts                                |   21 
 b/DOGEAR_FE/src/app/Services/author.service.ts                                    |   21 
 b/DOGEAR_FE/src/app/Services/genre.service.ts                                     |   17 
 b/DOGEAR_FE/src/app/Services/isbn.service.ts                                      |   16 
 b/DOGEAR_FE/src/app/Services/publication-type.service.ts                          |   23 
 b/DOGEAR_FE/src/app/Services/publication.service.ts                               |   31 +
 b/DOGEAR_FE/src/app/Services/statistics.service.ts                                |   16 
 b/DOGEAR_FE/src/app/app.routes.ts                                                 |    2 
 41 files changed, 1478 insertions(+), 21 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit 6a1923b9a9de0efaedaeffac71f314281917eda1	refs/remotes/origin/1241038_branch (origin/1241038_branch)
Author: 1241038-CT <1241038@isep.ipp.pt>
Date:   Fri Nov 20 21:25:50 2026 +0000

    fiz a US051 (a editora consulta as estatísticas de leitura das suas publicações em gráficos: nº de leitores, percentagem média lida e taxa de conclusão)
    
    Nova página:
    - /editora/:publisherId/estatisticas (componente publisher-statistics), com ligação “Estatísticas de leitura” no publisher-menu.
    
    ______
    
    Usa o endpoint da US035 da LEITURA_BE (GET /api/publishers/:publisherId/statistics) através do novo statistics.service e do model publisher-statistics.
    
    Cartões com os totais da editora; gráfico de barras com o nº de leitores por publicação; gráfico com a % média lida e a taxa de conclusão por publicação; tabela com os valores exatos.
    
    Os gráficos são feitos em HTML/CSS, sem dependências novas. São gerados a partir de uma lista de indicadores no componente, por isso juntar um indicador é só acrescentar uma linha a essa lista e uma cor ao CSS.
    
    Mostra as publicações PUBLICADAS e RETIRADAS (estas assinaladas como “RETIRADA”), incluindo as que não têm leitores. Avisos de erro iguais aos das outras US (editora inexistente, servidor em baixo).
    Sem alterações no backend.

M	DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.html
M	DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.ts
A	DOGEAR_FE/src/app/Components/publisher-statistics/publisher-statistics.css
A	DOGEAR_FE/src/app/Components/publisher-statistics/publisher-statistics.html
A	DOGEAR_FE/src/app/Components/publisher-statistics/publisher-statistics.ts
A	DOGEAR_FE/src/app/Models/publisher-statistics.ts
A	DOGEAR_FE/src/app/Services/statistics.service.ts
M	DOGEAR_FE/src/app/app.routes.ts

commit d2f0f28f356979ff35b37c8a61251c54ec0183a6	refs/remotes/origin/1241038_branch
Author: 1241038-CT <1241038@isep.ipp.pt>
Date:   Fri Nov 20 20:41:01 2026 +0000

    fiz a US050 (listar publicações por estado, ver o motivo das rejeições, corrigir e ressubmeter as rejeitadas, pedir alterações e retirar as publicadas)
    
    US050 – Como editora, listar as minhas publicações por estado, ver o motivo das rejeições, corrigir e voltar a submeter publicações rejeitadas, pedir alterações às publicações publicadas e retirá-las do catálogo.
    
    DOGEAR_FE
    - Novo ecrã "As minhas publicações" (/editora/:publisherId/publicacoes, componente publisher-publications):
      - filtro por estado (Todas, SUBMETIDA, PUBLICADA, REJEITADA, RETIRADA) e tabela com título, estado, data de submissão e motivo da rejeição;
      - REJEITADA: link "Corrigir e voltar a submeter";
      - PUBLICADA: "Pedir alteração" (título e sinopse na própria linha, pré-preenchidos; obrigatórios e pelo menos um tem de mudar) e "Retirar" (com confirmação).
    - Corrigir e ressubmeter: reaproveita o formulário da US049 (publication-submission) na rota /editora/:publisherId/publicacoes/:publicationId/corrigir:
      - vem pré-preenchido com a publicação rejeitada (incluindo tipo, autores e géneros) e mostra o motivo da rejeição;
      - só abre para publicações rejeitadas; esconde o pré-preenchimento por ISBN; o "Confirmar" chama o resubmit;
      - avisa e não deixa avançar se o tipo ou algum género tiverem ficado inativos entretanto (com botão para remover o género).
      - Sem publicationId, a submissão da US049 fica igual.
    - publication.service: getPublications (com estado opcional), getPublication, resubmitPublication, requestChange, retirePublication.
    - Modelos: publication-listing, change-request; publication passa a ter authorIds, publicationTypeId e genreIds.
    - Rotas novas em app.routes.ts e link "As minhas publicações" no publisher-menu.
    
    CATALOGO_BE (alteração só aditiva)
    - Publication2detail_dto passa a devolver também AuthorIds, PublicationTypeId e GenreIds (preenchidos em PublicationService.PublicationDetail).
    - Motivo: o PUT /api/Publications/{id}/resubmit (US012) exige ids, mas o detalhe só devolvia os nomes, por isso o FE não conseguia pré-preencher o formulário de correção. Converter os nomes em ids no FE falharia com autores homónimos e com tipos ou géneros entretanto inativados, que não aparecem nas listas de ativos.
    - As propriedades não são "required" e as listas começam vazias, por isso o código existente continua a compilar. Os clientes atuais (FE da US039, LEITURA_BE) não são afetados, porque só há campos novos no JSON. Não é feita nenhuma consulta extra à base de dados, porque autores, tipo e géneros já eram carregados.
    
    Testes: manuais (12 cenários: lista e filtro, editora inexistente, corrigir e ressubmeter, correção de uma publicação não rejeitada, retirar com cancelamento/sucesso/409, pedido de alteração com validações e 409, regressão da US049).

M	CATALOGO_BE/Models/DTO/Publication2detail_dto.cs
M	CATALOGO_BE/Services/PublicationService.cs
M	DOGEAR_FE/src/app/Components/publication-submission/publication-submission.css
M	DOGEAR_FE/src/app/Components/publication-submission/publication-submission.html
M	DOGEAR_FE/src/app/Components/publication-submission/publication-submission.ts
M	DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.html
M	DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.ts
A	DOGEAR_FE/src/app/Components/publisher-publications/publisher-publications.css
A	DOGEAR_FE/src/app/Components/publisher-publications/publisher-publications.html
A	DOGEAR_FE/src/app/Components/publisher-publications/publisher-publications.ts
A	DOGEAR_FE/src/app/Models/change-request.ts
A	DOGEAR_FE/src/app/Models/publication-listing.ts
M	DOGEAR_FE/src/app/Models/publication.ts
M	DOGEAR_FE/src/app/Services/publication.service.ts
M	DOGEAR_FE/src/app/app.routes.ts

commit c9b4163408eb49e9cb6f642a02b19beb9e424ca1	refs/remotes/origin/1241038_branch
Author: 1241038-CT <1241038@isep.ipp.pt>
Date:   Fri Nov 20 19:16:30 2026 +0000

    US049 – Submeter publicação (editora)
    
    Formulário que permite a editora submeter uma publicação, também está incluído o pré-preenchimento a partir do ISBN, assim como a pesquisa e criação de autores, a escolha de tipo de publicação e géneros ativos (inativos não aparecem na seleção) e pré-visualização dos dados preenchidos antes de confirmar. Apenas endpoints já existentes de CATALOGO_BE são usados.
    
    Rota
    - /editora/:publisherId/submeter (a editora é indicada no URL, como o leitor em /leitor/:readerId/...)
    
    Ficheiros novos:
    
    Models
    - author.ts, - genre.ts, - publication-type.ts, - publication-type-detail.ts, - isbn-metadata.ts, -new-publication.ts, -publication.ts
    
    Services
    - isbn.service.ts: GET /api/Isbn/{isbn} (metadados da OpenLibrary)
    - author.service.ts: pesquisar (GET /api/Authors/search/{name}) e criar (POST /api/Authors) autores
    - publication-type.service.ts`: tipos ativos (filtrados no FE) e detalhe do tipo (unidade da extensão e formatos aceites)
    - genre.service.ts: géneros ativos (filtrados no FE)
    - publication.service.ts: submeter (POST /api/Publications); preparado para a US050
    
    Components
    - publisher-menu: menu da editora (preparado para a US050/US051)
    - publication-submission: ecrã da US049
    
    Ficheiros alterados:
    - app.routes.ts: nova rota da US049
    
    Funcionalidades:
    - ISBN: preenche o título, a capa e o ISBN; a data de edição fica vazia, com o ano do ISBN como dica; os autores existentes são adicionados e os inexistentes aparecem com o botão "Criar autor"
    - Autores: pesquisar, adicionar, remover e criar autores
    - Tipo e géneros: só os ativos; o tipo mostra os formatos aceites e a unidade da extensão (páginas/minutos)
    - ISBN/ISSN: os tipos periódicos (Revista/Jornal) pedem o ISSN e o número de edição; os outros pedem o ISBN
    - Pré-visualização: valida os campos obrigatórios e o formato do ficheiro; "Voltar a editar" mantém os dados; só "Confirmar submissão" envia a publicação
    - Resultado: mostra o nº, o estado SUBMETIDA e a data; os erros do CATALOGO_BE (400/404/409) aparecem em português
    - A página sobe até ao aviso sempre que aparece uma mensagem
    
    Testes
    Teste manual com o CATALOGO_BE e o ng serve: tipos e géneros inativos escondidos, ISBN válido e inválido, criação de autor (incluindo duplicado), ISBN/ISSN conforme o tipo, campos em falta, formato do ficheiro, voltar a editar, submissão com sucesso, ISBN repetido (409) e revista com ISSN.
    
    Notas: tbm coloquei um window.scrollTo() para quando se coloca algo errado, achei que ficou bonito :P

A	DOGEAR_FE/src/app/Components/publication-submission/publication-submission.css
A	DOGEAR_FE/src/app/Components/publication-submission/publication-submission.html
A	DOGEAR_FE/src/app/Components/publication-submission/publication-submission.ts
A	DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.css
A	DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.html
A	DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.ts
A	DOGEAR_FE/src/app/Models/author.ts
A	DOGEAR_FE/src/app/Models/genre.ts
A	DOGEAR_FE/src/app/Models/isbn-metadata.ts
A	DOGEAR_FE/src/app/Models/new-publication.ts
A	DOGEAR_FE/src/app/Models/publication-type-detail.ts
A	DOGEAR_FE/src/app/Models/publication-type.ts
A	DOGEAR_FE/src/app/Models/publication.ts
A	DOGEAR_FE/src/app/Services/author.service.ts
A	DOGEAR_FE/src/app/Services/genre.service.ts
A	DOGEAR_FE/src/app/Services/isbn.service.ts
A	DOGEAR_FE/src/app/Services/publication-type.service.ts
A	DOGEAR_FE/src/app/Services/publication.service.ts
M	DOGEAR_FE/src/app/app.routes.ts
</pre>

</details>

#### 1241072@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /CATALOGO_BE/Repositories/LeituraRepository.cs                                                  |   28 
 /LEITURA_BE/postman/US035.postman_collection.json                                               |  911 ++++++
 CATALOGO_BE/Program.cs                                                                          |    7 
 LEITURA_BE/app.js                                                                               |    8 
 LEITURA_BE/controllers/review.controller.js                                                     |    1 
 LEITURA_BE/controllers/subscription.controller.js                                               |    7 
 LEITURA_BE/models/DTO/review.dto.js                                                             |    9 
 LEITURA_BE/repositories/libraryItem.repository.js                                               |   25 
 LEITURA_BE/routes/review.routes.js                                                              |    6 
 LEITURA_BE/routes/subscription.routes.js                                                        |    5 
 LEITURA_BE/services/review.service.js                                                           |    1 
 LEITURA_BE/services/subscription.service.js                                                     |    7 
 b/CATALOGO_BE/CATALOGO_BE.csproj                                                                |    1 
 b/CATALOGO_BE/Controllers/CatalogController.cs                                                  |   30 
 b/CATALOGO_BE/Controllers/PublicationTypesController.cs                                         |    4 
 b/CATALOGO_BE/Controllers/PublicationsController.cs                                             |   24 
 b/CATALOGO_BE/Models/DTO/Catalog2detail_dto.cs                                                  |    3 
 b/CATALOGO_BE/Models/DTO/Catalog2listing_dto.cs                                                 |    3 
 b/CATALOGO_BE/Models/DTO/CatalogSearch_dto.cs                                                   |    1 
 b/CATALOGO_BE/Program.cs                                                                        |   28 
 b/CATALOGO_BE/Repositories/LeituraRepository.cs                                                 |   53 
 b/CATALOGO_BE/Services/CatalogService.cs                                                        |  111 
 b/CATALOGO_BE/Services/PublicationService.cs                                                    |   43 
 b/DOGEAR_FE/src/app/Components/admin-menu/admin-menu.css                                        |   24 
 b/DOGEAR_FE/src/app/Components/admin-menu/admin-menu.html                                       |    5 
 b/DOGEAR_FE/src/app/Components/admin-menu/admin-menu.ts                                         |   20 
 b/DOGEAR_FE/src/app/Components/login/login.css                                                  |   32 
 b/DOGEAR_FE/src/app/Components/login/login.html                                                 |   19 
 b/DOGEAR_FE/src/app/Components/login/login.ts                                                   |   29 
 b/DOGEAR_FE/src/app/Components/pending-subscriptions/pending-subscriptions.css                  |   36 
 b/DOGEAR_FE/src/app/Components/pending-subscriptions/pending-subscriptions.html                 |   34 
 b/DOGEAR_FE/src/app/Components/pending-subscriptions/pending-subscriptions.ts                   |   45 
 b/DOGEAR_FE/src/app/Components/public-menu/public-menu.html                                     |    1 
 b/DOGEAR_FE/src/app/Components/public-menu/public-menu.ts                                       |    1 
 b/DOGEAR_FE/src/app/Components/publication-type-registration/publication-type-registration.css  |   42 
 b/DOGEAR_FE/src/app/Components/publication-type-registration/publication-type-registration.html |   82 
 b/DOGEAR_FE/src/app/Components/publication-type-registration/publication-type-registration.ts   |   56 
 b/DOGEAR_FE/src/app/Components/reader-menu/reader-menu.css                                      |   12 
 b/DOGEAR_FE/src/app/Components/reader-menu/reader-menu.html                                     |    3 
 b/DOGEAR_FE/src/app/Components/reader-menu/reader-menu.ts                                       |   12 
 b/DOGEAR_FE/src/app/Components/reader-profile/reader-profile.html                               |    5 
 b/DOGEAR_FE/src/app/Components/reader-profile/reader-profile.ts                                 |    3 
 b/DOGEAR_FE/src/app/Components/reader-registration/reader-registration.html                     |    6 
 b/DOGEAR_FE/src/app/Components/reader-registration/reader-registration.ts                       |    3 
 b/DOGEAR_FE/src/app/Models/new-publication-type.ts                                              |    8 
 b/DOGEAR_FE/src/app/Models/pending-subscription.ts                                              |   12 
 b/DOGEAR_FE/src/app/Models/session.ts                                                           |    8 
 b/DOGEAR_FE/src/app/Services/auth.service.ts                                                    |   35 
 b/DOGEAR_FE/src/app/Services/publication-type.service.ts                                        |   11 
 b/DOGEAR_FE/src/app/Services/reader.service.ts                                                  |    8 
 b/DOGEAR_FE/src/app/Services/subscription.service.ts                                            |   11 
 b/DOGEAR_FE/src/app/Utils/auth.guard.ts                                                         |   22 
 b/DOGEAR_FE/src/app/Utils/auth.interceptor.ts                                                   |   12 
 b/DOGEAR_FE/src/app/Utils/error-message.ts                                                      |   12 
 b/DOGEAR_FE/src/app/app.config.ts                                                               |    3 
 b/DOGEAR_FE/src/app/app.routes.ts                                                               |    8 
 b/LEITURA_BE/.env.example                                                                       |    6 
 b/LEITURA_BE/app.js                                                                             |    4 
 b/LEITURA_BE/controllers/auth.controller.js                                                     |    6 
 b/LEITURA_BE/controllers/library.controller.js                                                  |    5 
 b/LEITURA_BE/controllers/review.controller.js                                                   |    6 
 b/LEITURA_BE/controllers/statistics.controller.js                                               |    6 
 b/LEITURA_BE/controllers/subscription.controller.js                                             |    5 
 b/LEITURA_BE/middleware.js                                                                      |   44 
 b/LEITURA_BE/models/DTO/auth.dto.js                                                             |    7 
 b/LEITURA_BE/models/DTO/review.dto.js                                                           |    7 
 b/LEITURA_BE/models/DTO/statistics.dto.js                                                       |   23 
 b/LEITURA_BE/models/DTO/subscription.dto.js                                                     |   13 
 b/LEITURA_BE/models/reader.js                                                                   |    2 
 b/LEITURA_BE/package-lock.json                                                                  |  133 
 b/LEITURA_BE/package.json                                                                       |    1 
 b/LEITURA_BE/postman/US035.postman_collection.json                                              |    1 
 b/LEITURA_BE/postman/US036.postman_collection.json                                              |  797 +++++
 b/LEITURA_BE/postman/US037.postman_collection.json                                              | 1332 ++++++++++
 b/LEITURA_BE/repositories/libraryItem.repository.js                                             |    5 
 b/LEITURA_BE/repositories/reader.repository.js                                                  |    5 
 b/LEITURA_BE/repositories/review.repository.js                                                  |   14 
 b/LEITURA_BE/repositories/subscription.repository.js                                            |    8 
 b/LEITURA_BE/routes/auth.routes.js                                                              |   20 
 b/LEITURA_BE/routes/library.routes.js                                                           |   13 
 b/LEITURA_BE/routes/reader.routes.js                                                            |   17 
 b/LEITURA_BE/routes/review.routes.js                                                            |   13 
 b/LEITURA_BE/routes/statistics.routes.js                                                        |   18 
 b/LEITURA_BE/routes/subscription.routes.js                                                      |   10 
 b/LEITURA_BE/services/auth.service.js                                                           |   35 
 b/LEITURA_BE/services/clients/catalogo.WebService.js                                            |    6 
 b/LEITURA_BE/services/library.service.js                                                        |    5 
 b/LEITURA_BE/services/reader.service.js                                                         |    7 
 b/LEITURA_BE/services/review.service.js                                                         |    9 
 b/LEITURA_BE/services/statistics.service.js                                                     |   31 
 b/LEITURA_BE/services/subscription.service.js                                                   |    6 
 b/LEITURA_BE/utils/exceptions.js                                                                |    8 
 b/LEITURA_BE/utils/password.js                                                                  |   14 
 b/README.md                                                                                     |   13 
 94 files changed, 4513 insertions(+), 78 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit 6aae1c969839f363c1810aea538303da9a5a9f4b	refs/remotes/origin/Ines (origin/Ines)
Author: inesinhaAF <1241072@isep.ipp.pt>
Date:   Sat Nov 21 15:37:42 2026 +0000

    realizei us055, us056, us05. as passwords de acesso estao no .env

M	CATALOGO_BE/CATALOGO_BE.csproj
M	CATALOGO_BE/Controllers/PublicationTypesController.cs
M	CATALOGO_BE/Program.cs
A	DOGEAR_FE/src/app/Components/admin-menu/admin-menu.css
A	DOGEAR_FE/src/app/Components/admin-menu/admin-menu.html
A	DOGEAR_FE/src/app/Components/admin-menu/admin-menu.ts
A	DOGEAR_FE/src/app/Components/login/login.css
A	DOGEAR_FE/src/app/Components/login/login.html
A	DOGEAR_FE/src/app/Components/login/login.ts
A	DOGEAR_FE/src/app/Components/pending-subscriptions/pending-subscriptions.css
A	DOGEAR_FE/src/app/Components/pending-subscriptions/pending-subscriptions.html
A	DOGEAR_FE/src/app/Components/pending-subscriptions/pending-subscriptions.ts
M	DOGEAR_FE/src/app/Components/public-menu/public-menu.html
M	DOGEAR_FE/src/app/Components/public-menu/public-menu.ts
A	DOGEAR_FE/src/app/Components/publication-type-registration/publication-type-registration.css
A	DOGEAR_FE/src/app/Components/publication-type-registration/publication-type-registration.html
A	DOGEAR_FE/src/app/Components/publication-type-registration/publication-type-registration.ts
M	DOGEAR_FE/src/app/Components/reader-menu/reader-menu.css
M	DOGEAR_FE/src/app/Components/reader-menu/reader-menu.html
M	DOGEAR_FE/src/app/Components/reader-menu/reader-menu.ts
M	DOGEAR_FE/src/app/Components/reader-profile/reader-profile.html
M	DOGEAR_FE/src/app/Components/reader-profile/reader-profile.ts
M	DOGEAR_FE/src/app/Components/reader-registration/reader-registration.html
M	DOGEAR_FE/src/app/Components/reader-registration/reader-registration.ts
A	DOGEAR_FE/src/app/Models/new-publication-type.ts
A	DOGEAR_FE/src/app/Models/pending-subscription.ts
A	DOGEAR_FE/src/app/Models/session.ts
A	DOGEAR_FE/src/app/Services/auth.service.ts
M	DOGEAR_FE/src/app/Services/publication-type.service.ts
M	DOGEAR_FE/src/app/Services/reader.service.ts
M	DOGEAR_FE/src/app/Services/subscription.service.ts
A	DOGEAR_FE/src/app/Utils/auth.guard.ts
A	DOGEAR_FE/src/app/Utils/auth.interceptor.ts
M	DOGEAR_FE/src/app/Utils/error-message.ts
M	DOGEAR_FE/src/app/app.config.ts
M	DOGEAR_FE/src/app/app.routes.ts
M	LEITURA_BE/.env.example
M	LEITURA_BE/app.js
A	LEITURA_BE/controllers/auth.controller.js
M	LEITURA_BE/controllers/subscription.controller.js
M	LEITURA_BE/middleware.js
A	LEITURA_BE/models/DTO/auth.dto.js
M	LEITURA_BE/models/DTO/subscription.dto.js
M	LEITURA_BE/models/reader.js
M	LEITURA_BE/package-lock.json
M	LEITURA_BE/package.json
M	LEITURA_BE/repositories/reader.repository.js
M	LEITURA_BE/repositories/subscription.repository.js
A	LEITURA_BE/routes/auth.routes.js
M	LEITURA_BE/routes/reader.routes.js
M	LEITURA_BE/routes/subscription.routes.js
A	LEITURA_BE/services/auth.service.js
M	LEITURA_BE/services/reader.service.js
M	LEITURA_BE/services/subscription.service.js
M	LEITURA_BE/utils/exceptions.js
A	LEITURA_BE/utils/password.js
M	README.md

commit d83e69d111de3d4af272d162a83fea38b239347b	refs/tags/Sprint_2
Author: inesinhaAF <1241072@isep.ipp.pt>
Date:   Wed Nov 4 16:49:37 2026 +0000

    US037 - catralogo apresenta classificaçao media...

M	CATALOGO_BE/Controllers/CatalogController.cs
M	CATALOGO_BE/Models/DTO/Catalog2detail_dto.cs
M	CATALOGO_BE/Models/DTO/Catalog2listing_dto.cs
M	CATALOGO_BE/Models/DTO/CatalogSearch_dto.cs
M	CATALOGO_BE/Repositories/LeituraRepository.cs
M	CATALOGO_BE/Services/CatalogService.cs
M	LEITURA_BE/app.js
M	LEITURA_BE/controllers/review.controller.js
M	LEITURA_BE/controllers/subscription.controller.js
M	LEITURA_BE/models/DTO/review.dto.js
A	LEITURA_BE/postman/US037.postman_collection.json
M	LEITURA_BE/repositories/review.repository.js
M	LEITURA_BE/routes/review.routes.js
M	LEITURA_BE/routes/subscription.routes.js
M	LEITURA_BE/services/review.service.js
M	LEITURA_BE/services/subscription.service.js

commit 1203b7c3ce93dd98db078c1122dfef1e4b3b1535	refs/tags/Sprint_2
Author: inesinhaAF <1241072@isep.ipp.pt>
Date:   Wed Nov 4 15:43:24 2026 +0000

    realizei o US 036 - a pub so pode ser retirada se nao estiver na biblio, ajeitei tb o us034 pois tinha um erro.

M	CATALOGO_BE/Controllers/PublicationsController.cs
M	CATALOGO_BE/Program.cs
A	CATALOGO_BE/Repositories/LeituraRepository.cs
M	CATALOGO_BE/Services/PublicationService.cs
M	LEITURA_BE/app.js
M	LEITURA_BE/controllers/library.controller.js
M	LEITURA_BE/controllers/review.controller.js
M	LEITURA_BE/models/DTO/review.dto.js
M	LEITURA_BE/postman/US035.postman_collection.json
A	LEITURA_BE/postman/US036.postman_collection.json
M	LEITURA_BE/repositories/libraryItem.repository.js
M	LEITURA_BE/routes/library.routes.js
M	LEITURA_BE/routes/review.routes.js
M	LEITURA_BE/services/library.service.js
M	LEITURA_BE/services/review.service.js

commit 681e04f89230aee0843810f5741622692fbc9c58	refs/tags/Sprint_2
Author: inesinhaAF <1241072@isep.ipp.pt>
Date:   Wed Nov 4 11:22:18 2026 +0000

    fiz a US035, a editora é capaz de consultar as estatisticas das pubs...

M	LEITURA_BE/app.js
A	LEITURA_BE/controllers/statistics.controller.js
A	LEITURA_BE/models/DTO/statistics.dto.js
A	LEITURA_BE/postman/US035.postman_collection.json
M	LEITURA_BE/repositories/libraryItem.repository.js
A	LEITURA_BE/routes/statistics.routes.js
M	LEITURA_BE/services/clients/catalogo.WebService.js
A	LEITURA_BE/services/statistics.service.js
</pre>

</details>

#### 1241146@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 DOGEAR_FE/src/app/Components/admin-menu/admin-menu.html                                       |    4 
 DOGEAR_FE/src/app/Components/admin-menu/admin-menu.ts                                         |    1 
 DOGEAR_FE/src/app/Components/change-request-comparison/change-request-comparison.css          |   37 
 DOGEAR_FE/src/app/Components/change-request-comparison/change-request-comparison.html         |   33 
 DOGEAR_FE/src/app/Components/change-request-comparison/change-request-comparison.ts           |   15 
 DOGEAR_FE/src/app/Components/curator-menu/curator-menu.css                                    |   12 
 DOGEAR_FE/src/app/Components/curator-menu/curator-menu.html                                   |    4 
 DOGEAR_FE/src/app/Components/curator-menu/curator-menu.ts                                     |   12 
 DOGEAR_FE/src/app/Components/genres-listing/genres-listing.css                                |   41 
 DOGEAR_FE/src/app/Components/genres-listing/genres-listing.html                               |   41 
 DOGEAR_FE/src/app/Components/genres-listing/genres-listing.ts                                 |   66 
 DOGEAR_FE/src/app/Components/pending-comments-listing/pending-comments-listing.css            |   40 
 DOGEAR_FE/src/app/Components/pending-comments-listing/pending-comments-listing.html           |   29 
 DOGEAR_FE/src/app/Components/pending-comments-listing/pending-comments-listing.ts             |   60 
 DOGEAR_FE/src/app/Components/pending-publications-listing/pending-publications-listing.css    |   39 
 DOGEAR_FE/src/app/Components/pending-publications-listing/pending-publications-listing.html   |   73 
 DOGEAR_FE/src/app/Components/pending-publications-listing/pending-publications-listing.ts     |  103 
 DOGEAR_FE/src/app/Components/publication-review/publication-review.css                        |   21 
 DOGEAR_FE/src/app/Components/publication-review/publication-review.html                       |   52 
 DOGEAR_FE/src/app/Components/publication-review/publication-review.ts                         |   14 
 DOGEAR_FE/src/app/Components/publication-type-form/publication-type-form.css                  |   27 
 DOGEAR_FE/src/app/Components/publication-type-form/publication-type-form.html                 |   26 
 DOGEAR_FE/src/app/Components/publication-type-form/publication-type-form.ts                   |   26 
 DOGEAR_FE/src/app/Components/publication-types-listing/publication-types-listing.css          |   32 
 DOGEAR_FE/src/app/Components/publication-types-listing/publication-types-listing.html         |   38 
 DOGEAR_FE/src/app/Components/publication-types-listing/publication-types-listing.ts           |   70 
 DOGEAR_FE/src/app/Components/publisher-detail/publisher-detail.css                            |   19 
 DOGEAR_FE/src/app/Components/publisher-detail/publisher-detail.html                           |   19 
 DOGEAR_FE/src/app/Components/publisher-detail/publisher-detail.ts                             |   13 
 DOGEAR_FE/src/app/Components/publisher-form/publisher-form.css                                |   27 
 DOGEAR_FE/src/app/Components/publisher-form/publisher-form.html                               |   23 
 DOGEAR_FE/src/app/Components/publisher-form/publisher-form.ts                                 |   18 
 DOGEAR_FE/src/app/Components/publishers-listing/publishers-listing.css                        |   28 
 DOGEAR_FE/src/app/Components/publishers-listing/publishers-listing.html                       |   36 
 DOGEAR_FE/src/app/Components/publishers-listing/publishers-listing.ts                         |   53 
 DOGEAR_FE/src/app/Components/subscription-plan-form/subscription-plan-form.css                |   32 
 DOGEAR_FE/src/app/Components/subscription-plan-form/subscription-plan-form.html               |   44 
 DOGEAR_FE/src/app/Components/subscription-plan-form/subscription-plan-form.ts                 |   36 
 DOGEAR_FE/src/app/Components/subscription-plans-management/subscription-plans-management.css  |   32 
 DOGEAR_FE/src/app/Components/subscription-plans-management/subscription-plans-management.html |   44 
 DOGEAR_FE/src/app/Components/subscription-plans-management/subscription-plans-management.ts   |   74 
 DOGEAR_FE/src/app/Models/pending-comment.ts                                                   |   13 
 DOGEAR_FE/src/app/Models/pending-tasks.ts                                                     |   21 
 DOGEAR_FE/src/app/Models/publisher.ts                                                         |   19 
 DOGEAR_FE/src/app/Models/subscription-plan.ts                                                 |   27 
 DOGEAR_FE/src/app/Services/comment-moderation.service.ts                                      |   27 
 DOGEAR_FE/src/app/Services/curator.service.ts                                                 |   43 
 DOGEAR_FE/src/app/Services/genre.service.ts                                                   |   25 
 DOGEAR_FE/src/app/Services/publication-type.service.ts                                        |   10 
 DOGEAR_FE/src/app/Services/publisher.service.ts                                               |   27 
 DOGEAR_FE/src/app/Services/subscription-plan.service.ts                                       |   29 
 DOGEAR_FE/src/app/app.routes.ts                                                               |   13 
 LEITURA_BE/postman/US032.postman_collection.json                                              | 1774 ++++++++
 LEITURA_BE/postman/US033.postman_collection.json                                              | 1829 ++++++++
 LEITURA_BE/postman/US034.postman_collection.json                                              | 2170 ++++++++++
 55 files changed, 7439 insertions(+), 2 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit 34d6e14fdc2d67f7e0c5a8fa4453d385c6255ef3	refs/remotes/origin/1241146 (origin/1241146)
Author: joaolopes1146 <1241146@isep.ipp.pt>
Date:   Sun Nov 22 15:29:23 2026 +0000

    US052, US053 e US054 - curador valida publicações e pedidos de alteração (versão atual e proposta lado a lado) e modera comentários; administrador gere tipos de publicação, géneros, planos de subscrição e editoras

M	DOGEAR_FE/src/app/Components/admin-menu/admin-menu.html
M	DOGEAR_FE/src/app/Components/admin-menu/admin-menu.ts
A	DOGEAR_FE/src/app/Components/change-request-comparison/change-request-comparison.css
A	DOGEAR_FE/src/app/Components/change-request-comparison/change-request-comparison.html
A	DOGEAR_FE/src/app/Components/change-request-comparison/change-request-comparison.ts
A	DOGEAR_FE/src/app/Components/curator-menu/curator-menu.css
A	DOGEAR_FE/src/app/Components/curator-menu/curator-menu.html
A	DOGEAR_FE/src/app/Components/curator-menu/curator-menu.ts
A	DOGEAR_FE/src/app/Components/genres-listing/genres-listing.css
A	DOGEAR_FE/src/app/Components/genres-listing/genres-listing.html
A	DOGEAR_FE/src/app/Components/genres-listing/genres-listing.ts
A	DOGEAR_FE/src/app/Components/pending-comments-listing/pending-comments-listing.css
A	DOGEAR_FE/src/app/Components/pending-comments-listing/pending-comments-listing.html
A	DOGEAR_FE/src/app/Components/pending-comments-listing/pending-comments-listing.ts
A	DOGEAR_FE/src/app/Components/pending-publications-listing/pending-publications-listing.css
A	DOGEAR_FE/src/app/Components/pending-publications-listing/pending-publications-listing.html
A	DOGEAR_FE/src/app/Components/pending-publications-listing/pending-publications-listing.ts
A	DOGEAR_FE/src/app/Components/publication-review/publication-review.css
A	DOGEAR_FE/src/app/Components/publication-review/publication-review.html
A	DOGEAR_FE/src/app/Components/publication-review/publication-review.ts
A	DOGEAR_FE/src/app/Components/publication-type-form/publication-type-form.css
A	DOGEAR_FE/src/app/Components/publication-type-form/publication-type-form.html
A	DOGEAR_FE/src/app/Components/publication-type-form/publication-type-form.ts
A	DOGEAR_FE/src/app/Components/publication-types-listing/publication-types-listing.css
A	DOGEAR_FE/src/app/Components/publication-types-listing/publication-types-listing.html
A	DOGEAR_FE/src/app/Components/publication-types-listing/publication-types-listing.ts
A	DOGEAR_FE/src/app/Components/publisher-detail/publisher-detail.css
A	DOGEAR_FE/src/app/Components/publisher-detail/publisher-detail.html
A	DOGEAR_FE/src/app/Components/publisher-detail/publisher-detail.ts
A	DOGEAR_FE/src/app/Components/publisher-form/publisher-form.css
A	DOGEAR_FE/src/app/Components/publisher-form/publisher-form.html
A	DOGEAR_FE/src/app/Components/publisher-form/publisher-form.ts
A	DOGEAR_FE/src/app/Components/publishers-listing/publishers-listing.css
A	DOGEAR_FE/src/app/Components/publishers-listing/publishers-listing.html
A	DOGEAR_FE/src/app/Components/publishers-listing/publishers-listing.ts
A	DOGEAR_FE/src/app/Components/subscription-plan-form/subscription-plan-form.css
A	DOGEAR_FE/src/app/Components/subscription-plan-form/subscription-plan-form.html
A	DOGEAR_FE/src/app/Components/subscription-plan-form/subscription-plan-form.ts
A	DOGEAR_FE/src/app/Components/subscription-plans-management/subscription-plans-management.css
A	DOGEAR_FE/src/app/Components/subscription-plans-management/subscription-plans-management.html
A	DOGEAR_FE/src/app/Components/subscription-plans-management/subscription-plans-management.ts
A	DOGEAR_FE/src/app/Models/pending-comment.ts
A	DOGEAR_FE/src/app/Models/pending-tasks.ts
A	DOGEAR_FE/src/app/Models/publisher.ts
M	DOGEAR_FE/src/app/Models/subscription-plan.ts
A	DOGEAR_FE/src/app/Services/comment-moderation.service.ts
A	DOGEAR_FE/src/app/Services/curator.service.ts
M	DOGEAR_FE/src/app/Services/genre.service.ts
M	DOGEAR_FE/src/app/Services/publication-type.service.ts
A	DOGEAR_FE/src/app/Services/publisher.service.ts
M	DOGEAR_FE/src/app/Services/subscription-plan.service.ts
M	DOGEAR_FE/src/app/app.routes.ts

commit 7bb76b633a5c9d4ad66855f213702237c7135542	refs/tags/Sprint_2
Author: joaolopes1146 <1241146@isep.ipp.pt>
Date:   Sun Nov 8 15:04:14 2026 +0000

    testes postman para US032, US033, US034

A	LEITURA_BE/postman/US032.postman_collection.json
A	LEITURA_BE/postman/US033.postman_collection.json
A	LEITURA_BE/postman/US034.postman_collection.json
</pre>

</details>

#### 1241173@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /DOGEAR_FE/src/app/Components/reading-view/reading-view.html                |   31 
 /DOGEAR_FE/src/app/Components/reading-view/reading-view.ts                  |   46 
 /DOGEAR_FE/src/app/Services/reading.service.ts                              |   30 
 /DOGEAR_FE/src/app/app.routes.ts                                            |    5 
 DOGEAR_FE/src/app/Components/reading-view/reading-view.html                 |    3 
 DOGEAR_FE/src/app/Components/reading-view/reading-view.ts                   |   18 
 b/CATALOGO_BE/Models/DTO/Catalog2detail_dto.cs                              |    1 
 b/CATALOGO_BE/Program.cs                                                    |   10 
 b/CATALOGO_BE/Services/CatalogService.cs                                    |    1 
 b/DOGEAR_FE/.editorconfig                                                   |   17 
 b/DOGEAR_FE/.gitignore                                                      |   44 
 b/DOGEAR_FE/.prettierrc                                                     |   12 
 b/DOGEAR_FE/.vscode/extensions.json                                         |    4 
 b/DOGEAR_FE/.vscode/launch.json                                             |   20 
 b/DOGEAR_FE/.vscode/mcp.json                                                |    8 
 b/DOGEAR_FE/.vscode/tasks.json                                              |   42 
 b/DOGEAR_FE/AGENTS.md                                                       |   59 
 b/DOGEAR_FE/README.md                                                       |   59 
 b/DOGEAR_FE/angular.json                                                    |   78 
 b/DOGEAR_FE/package-lock.json                                               | 7286 ++++++++++
 b/DOGEAR_FE/package.json                                                    |   32 
 b/DOGEAR_FE/public/favicon.ico                                              |binary
 b/DOGEAR_FE/src/app/Components/app/app.html                                 |    2 
 b/DOGEAR_FE/src/app/Components/app/app.spec.ts                              |   24 
 b/DOGEAR_FE/src/app/Components/app/app.ts                                   |   12 
 b/DOGEAR_FE/src/app/Components/library-listing/library-listing.html         |    5 
 b/DOGEAR_FE/src/app/Components/library-listing/library-listing.ts           |    2 
 b/DOGEAR_FE/src/app/Components/reader-review/reader-review.css              |   61 
 b/DOGEAR_FE/src/app/Components/reader-review/reader-review.html             |   53 
 b/DOGEAR_FE/src/app/Components/reader-review/reader-review.ts               |   65 
 b/DOGEAR_FE/src/app/Components/reading-annotations/reading-annotations.css  |   60 
 b/DOGEAR_FE/src/app/Components/reading-annotations/reading-annotations.html |   89 
 b/DOGEAR_FE/src/app/Components/reading-annotations/reading-annotations.ts   |  123 
 b/DOGEAR_FE/src/app/Components/reading-view/reading-view.css                |   49 
 b/DOGEAR_FE/src/app/Components/reading-view/reading-view.html               |    4 
 b/DOGEAR_FE/src/app/Components/reading-view/reading-view.ts                 |    3 
 b/DOGEAR_FE/src/app/Models/bookmark.ts                                      |    9 
 b/DOGEAR_FE/src/app/Models/catalog-detail.ts                                |    1 
 b/DOGEAR_FE/src/app/Models/highlight.ts                                     |    8 
 b/DOGEAR_FE/src/app/Models/note.ts                                          |    9 
 b/DOGEAR_FE/src/app/Models/page.ts                                          |   11 
 b/DOGEAR_FE/src/app/Models/review.ts                                        |   17 
 b/DOGEAR_FE/src/app/Services/bookmark.service.ts                            |   31 
 b/DOGEAR_FE/src/app/Services/highlight.service.ts                           |   30 
 b/DOGEAR_FE/src/app/Services/note.service.ts                                |   31 
 b/DOGEAR_FE/src/app/Services/reading.service.ts                             |    5 
 b/DOGEAR_FE/src/app/Services/review.service.ts                              |   28 
 b/DOGEAR_FE/src/app/app.config.ts                                           |   12 
 b/DOGEAR_FE/src/app/app.routes.ts                                           |    2 
 b/DOGEAR_FE/src/environments/environment.development.ts                     |    5 
 b/DOGEAR_FE/src/environments/environment.ts                                 |    5 
 b/DOGEAR_FE/src/index.html                                                  |   13 
 b/DOGEAR_FE/src/main.ts                                                     |    6 
 b/DOGEAR_FE/src/styles.css                                                  |    1 
 b/DOGEAR_FE/tsconfig.app.json                                               |   14 
 b/DOGEAR_FE/tsconfig.json                                                   |   31 
 b/DOGEAR_FE/tsconfig.spec.json                                              |   14 
 b/LEITURA_BE/app.js                                                         |    2 
 b/LEITURA_BE/controllers/reading.controller.js                              |    8 
 b/LEITURA_BE/package-lock.json                                              |   27 
 b/LEITURA_BE/package.json                                                   |    1 
 b/LEITURA_BE/routes/reading.routes.js                                       |   17 
 b/LEITURA_BE/services/reading.service.js                                    |   37 
 63 files changed, 8719 insertions(+), 6 deletions(-), 8 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit f89a59b019ad834b0c057a189fee86a0ebb18e90	refs/remotes/origin/1241173 (origin/1241173)
Author: Rafael Monteiro <1241173@isep.ipp.pt>
Date:   Fri Nov 20 18:09:18 2026 +0000

    US048 - avaliar publicação concluída, alterar/eliminar a avaliação e ver o estado de moderação do comentário

A	DOGEAR_FE/src/app/Components/reader-review/reader-review.css
A	DOGEAR_FE/src/app/Components/reader-review/reader-review.html
A	DOGEAR_FE/src/app/Components/reader-review/reader-review.ts
M	DOGEAR_FE/src/app/Components/reading-view/reading-view.html
M	DOGEAR_FE/src/app/Components/reading-view/reading-view.ts
A	DOGEAR_FE/src/app/Models/review.ts
M	DOGEAR_FE/src/app/Services/review.service.ts

commit de79ff38c36d780b1d5b2c08d4c121ce1f445bc5	refs/remotes/origin/1241146
Author: Rafael Monteiro <1241173@isep.ipp.pt>
Date:   Fri Nov 20 17:54:25 2026 +0000

    US047 - marcadores, destaques e notas no ecrã de leitura, com navegação para a posição de cada um

A	DOGEAR_FE/src/app/Components/reading-annotations/reading-annotations.css
A	DOGEAR_FE/src/app/Components/reading-annotations/reading-annotations.html
A	DOGEAR_FE/src/app/Components/reading-annotations/reading-annotations.ts
M	DOGEAR_FE/src/app/Components/reading-view/reading-view.html
M	DOGEAR_FE/src/app/Components/reading-view/reading-view.ts
A	DOGEAR_FE/src/app/Models/bookmark.ts
M	DOGEAR_FE/src/app/Models/catalog-detail.ts
A	DOGEAR_FE/src/app/Models/highlight.ts
A	DOGEAR_FE/src/app/Models/note.ts
A	DOGEAR_FE/src/app/Services/bookmark.service.ts
A	DOGEAR_FE/src/app/Services/highlight.service.ts
A	DOGEAR_FE/src/app/Services/note.service.ts
M	DOGEAR_FE/src/app/Services/reading.service.ts

commit cabfc60765c788cbbf27bfe134b2c46a8e4f1a51	refs/remotes/origin/1241146
Author: Rafael Monteiro <1241173@isep.ipp.pt>
Date:   Fri Nov 20 17:41:18 2026 +0000

    US046 - ecrã de leitura: ler a página atual e navegar para a página seguinte/anterior

M	DOGEAR_FE/src/app/Components/library-listing/library-listing.html
M	DOGEAR_FE/src/app/Components/library-listing/library-listing.ts
A	DOGEAR_FE/src/app/Components/reading-view/reading-view.css
A	DOGEAR_FE/src/app/Components/reading-view/reading-view.html
A	DOGEAR_FE/src/app/Components/reading-view/reading-view.ts
A	DOGEAR_FE/src/app/Models/page.ts
A	DOGEAR_FE/src/app/Services/reading.service.ts
M	DOGEAR_FE/src/app/app.routes.ts

commit cf820bfc656d631f24458ca5d01b401e90ef53c7	refs/remotes/origin/1241146
Author: Rafael Monteiro <1241173@isep.ipp.pt>
Date:   Tue Nov 17 15:59:35 2026 +0000

    Suporte às US046/US047: página atual, ir para uma posição e AllowsHighlights no detalhe do catálogo

M	CATALOGO_BE/Models/DTO/Catalog2detail_dto.cs
M	CATALOGO_BE/Services/CatalogService.cs
M	LEITURA_BE/controllers/reading.controller.js
M	LEITURA_BE/routes/reading.routes.js
M	LEITURA_BE/services/reading.service.js

commit f28ca4b3deb3331870ddc2a58a2846fd959ab924	refs/remotes/origin/1241146
Author: Rafael Monteiro <1241173@isep.ipp.pt>
Date:   Tue Nov 17 15:33:19 2026 +0000

    Ativa CORS no CATALOGO_BE e na LEITURA_BE para o DOGEAR_FE (localhost:4200)

M	CATALOGO_BE/Program.cs
M	LEITURA_BE/app.js
M	LEITURA_BE/package-lock.json
M	LEITURA_BE/package.json

commit 1fde8fb840f25ac844ee1d17899da7c8f6622114	refs/remotes/origin/1241146
Author: Rafael Monteiro <1241173@isep.ipp.pt>
Date:   Tue Nov 17 15:24:12 2026 +0000

    DOGEAR_FE: estrutura inicial Angular (Components/Models/Services, environments e HttpClient)

A	DOGEAR_FE/.editorconfig
A	DOGEAR_FE/.gitignore
A	DOGEAR_FE/.prettierrc
A	DOGEAR_FE/.vscode/extensions.json
A	DOGEAR_FE/.vscode/launch.json
A	DOGEAR_FE/.vscode/mcp.json
A	DOGEAR_FE/.vscode/tasks.json
A	DOGEAR_FE/AGENTS.md
A	DOGEAR_FE/README.md
A	DOGEAR_FE/angular.json
A	DOGEAR_FE/package-lock.json
A	DOGEAR_FE/package.json
A	DOGEAR_FE/public/favicon.ico
A	DOGEAR_FE/src/app/Components/app/app.css
A	DOGEAR_FE/src/app/Components/app/app.html
A	DOGEAR_FE/src/app/Components/app/app.spec.ts
A	DOGEAR_FE/src/app/Components/app/app.ts
A	DOGEAR_FE/src/app/Models/.gitkeep
A	DOGEAR_FE/src/app/Services/.gitkeep
A	DOGEAR_FE/src/app/app.config.ts
A	DOGEAR_FE/src/app/app.routes.ts
A	DOGEAR_FE/src/environments/environment.development.ts
A	DOGEAR_FE/src/environments/environment.ts
A	DOGEAR_FE/src/index.html
A	DOGEAR_FE/src/main.ts
A	DOGEAR_FE/src/styles.css
A	DOGEAR_FE/tsconfig.app.json
A	DOGEAR_FE/tsconfig.json
A	DOGEAR_FE/tsconfig.spec.json
</pre>

</details>

#### 1241734@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /DOGEAR_FE/src/app/Components/public-menu/public-menu.html                              |    4 
 CATALOGO_BE/Services/PublicationService.cs                                              |   54 
 DOGEAR_FE/src/app/app.routes.ts                                                         |    9 
 a/LEITURA_BE/services/clients/catalogo.WebService.js                                    |   38 
 b/CATALOGO_BE/Controllers/CuratorsController.cs                                         |   60 
 b/CATALOGO_BE/Controllers/PublicationsController.cs                                     |    4 
 b/CATALOGO_BE/Migrations/20261108213233_AddCurators.Designer.cs                         |  466 ++
 b/CATALOGO_BE/Migrations/20261108213233_AddCurators.cs                                  |  129 
 b/CATALOGO_BE/Migrations/CatalogContextModelSnapshot.cs                                 |   47 
 b/CATALOGO_BE/Models/CatalogContext.cs                                                  |   13 
 b/CATALOGO_BE/Models/Curator.cs                                                         |    9 
 b/CATALOGO_BE/Models/DTO/Curator2create_dto.cs                                          |    7 
 b/CATALOGO_BE/Models/DTO/Curator2detail_dto.cs                                          |    8 
 b/CATALOGO_BE/Models/DTO/PendingTasks_dto.cs                                            |    1 
 b/CATALOGO_BE/Models/DTO/Publication2approve_dto.cs                                     |    1 
 b/CATALOGO_BE/Models/Publication.cs                                                     |    1 
 b/CATALOGO_BE/Models/PublicationChangeRequest.cs                                        |    1 
 b/CATALOGO_BE/Repositories/CuratorRepository.cs                                         |   44 
 b/CATALOGO_BE/Repositories/PublicationRepository.cs                                     |    8 
 b/CATALOGO_BE/Services/CuratorService.cs                                                |   87 
 b/CATALOGO_BE/Services/GenreService.cs                                                  |    1 
 b/CATALOGO_BE/Services/PublicationService.cs                                            |    1 
 b/CATALOGO_BE/Services/PublicationTypeService.cs                                        |    1 
 b/CATALOGO_BE/Services/PublisherService.cs                                              |    1 
 b/CATALOGO_BE/Services/SubscriptionPlanService.cs                                       |    1 
 b/CATALOGO_BE/postman/US001.postman_collection.json                                     |  538 ++
 b/CATALOGO_BE/postman/US002.postman_collection.json                                     |  724 ++++
 b/CATALOGO_BE/postman/US003.postman_collection.json                                     |  762 ++++
 b/CATALOGO_BE/postman/US004.postman_collection.json                                     |  764 ++++
 b/CATALOGO_BE/postman/US005.postman_collection.json                                     |  776 ++++
 b/CATALOGO_BE/postman/US006.postman_collection.json                                     |  264 +
 b/CATALOGO_BE/postman/US007.postman_collection.json                                     |  541 +++
 b/CATALOGO_BE/postman/US008.postman_collection.json                                     |  436 ++
 b/CATALOGO_BE/postman/US009.postman_collection.json                                     |  230 +
 b/CATALOGO_BE/postman/US010.postman_collection.json                                     | 1801 ++++++++++
 b/CATALOGO_BE/postman/US011.postman_collection.json                                     |  848 ++++
 b/CATALOGO_BE/postman/US012.postman_collection.json                                     |  833 ++++
 b/CATALOGO_BE/postman/US013.postman_collection.json                                     |  732 ++++
 b/CATALOGO_BE/postman/US014.postman_collection.json                                     |  566 +++
 b/CATALOGO_BE/postman/US015.postman_collection.json                                     |  652 +++
 b/CATALOGO_BE/postman/US016.postman_collection.json                                     | 1551 ++++++++
 b/CATALOGO_BE/postman/US017.postman_collection.json                                     | 1261 +++++++
 b/DOGEAR_FE/src/app/Components/catalog-listing/catalog-listing.css                      |   40 
 b/DOGEAR_FE/src/app/Components/catalog-listing/catalog-listing.html                     |   55 
 b/DOGEAR_FE/src/app/Components/catalog-listing/catalog-listing.ts                       |   40 
 b/DOGEAR_FE/src/app/Components/change-request-comparison/change-request-comparison.css  |    5 
 b/DOGEAR_FE/src/app/Components/change-request-comparison/change-request-comparison.html |    2 
 b/DOGEAR_FE/src/app/Components/curator-access/curator-access.css                        |   27 
 b/DOGEAR_FE/src/app/Components/curator-access/curator-access.html                       |   25 
 b/DOGEAR_FE/src/app/Components/curator-access/curator-access.ts                         |   32 
 b/DOGEAR_FE/src/app/Components/curator-menu/curator-menu.html                           |    1 
 b/DOGEAR_FE/src/app/Components/public-menu/public-menu.css                              |   12 
 b/DOGEAR_FE/src/app/Components/public-menu/public-menu.html                             |    2 
 b/DOGEAR_FE/src/app/Components/public-menu/public-menu.ts                               |   11 
 b/DOGEAR_FE/src/app/Components/publication-detail/publication-detail.css                |   44 
 b/DOGEAR_FE/src/app/Components/publication-detail/publication-detail.html               |   72 
 b/DOGEAR_FE/src/app/Components/publication-detail/publication-detail.ts                 |   44 
 b/DOGEAR_FE/src/app/Components/publisher-access/publisher-access.css                    |   27 
 b/DOGEAR_FE/src/app/Components/publisher-access/publisher-access.html                   |   24 
 b/DOGEAR_FE/src/app/Components/publisher-access/publisher-access.ts                     |   32 
 b/DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.html                       |    1 
 b/DOGEAR_FE/src/app/Components/reader-menu/reader-menu.html                             |    1 
 b/DOGEAR_FE/src/app/Components/reader-profile/reader-profile.css                        |   36 
 b/DOGEAR_FE/src/app/Components/reader-profile/reader-profile.html                       |   29 
 b/DOGEAR_FE/src/app/Components/reader-profile/reader-profile.ts                         |   39 
 b/DOGEAR_FE/src/app/Components/reader-registration/reader-registration.css              |   32 
 b/DOGEAR_FE/src/app/Components/reader-registration/reader-registration.html             |   53 
 b/DOGEAR_FE/src/app/Components/reader-registration/reader-registration.ts               |   41 
 b/DOGEAR_FE/src/app/Components/reading-annotations/reading-annotations.html             |    4 
 b/DOGEAR_FE/src/app/Components/reading-annotations/reading-annotations.spec.ts          |   27 
 b/DOGEAR_FE/src/app/Components/reading-annotations/reading-annotations.ts               |    6 
 b/DOGEAR_FE/src/app/Components/reading-view/reading-view.html                           |    6 
 b/DOGEAR_FE/src/app/Components/reading-view/reading-view.ts                             |    5 
 b/DOGEAR_FE/src/app/Models/catalog-detail.ts                                            |   21 
 b/DOGEAR_FE/src/app/Models/catalog-filters.ts                                           |    8 
 b/DOGEAR_FE/src/app/Models/curator.ts                                                   |    6 
 b/DOGEAR_FE/src/app/Models/pending-tasks.ts                                             |    1 
 b/DOGEAR_FE/src/app/Models/public-comment.ts                                            |    8 
 b/DOGEAR_FE/src/app/Models/reader.ts                                                    |    8 
 b/DOGEAR_FE/src/app/Models/reviews-summary.ts                                           |    9 
 b/DOGEAR_FE/src/app/Services/catalog.service.ts                                         |   18 
 b/DOGEAR_FE/src/app/Services/curator.service.ts                                         |    6 
 b/DOGEAR_FE/src/app/Services/reader.service.ts                                          |   26 
 b/DOGEAR_FE/src/app/Services/review.service.ts                                          |   16 
 b/DOGEAR_FE/src/app/app.routes.ts                                                       |   10 
 b/LEITURA_BE/postman/US022.postman_collection.json                                      |  736 ++++
 b/LEITURA_BE/postman/US023.postman_collection.json                                      | 1502 ++++++++
 b/LEITURA_BE/postman/US024.postman_collection.json                                      | 1338 +++++++
 b/LEITURA_BE/postman/US025.postman_collection.json                                      | 1492 ++++++++
 b/LEITURA_BE/postman/US026.postman_collection.json                                      |   45 
 b/LEITURA_BE/postman/US027.postman_collection.json                                      |   44 
 b/LEITURA_BE/postman/US028.postman_collection.json                                      |   44 
 b/LEITURA_BE/postman/US029.postman_collection.json                                      | 1658 +++++++++
 b/LEITURA_BE/postman/US030.postman_collection.json                                      | 1648 +++++++++
 b/LEITURA_BE/postman/US031.postman_collection.json                                      | 1788 +++++++++
 b/LEITURA_BE/postman/US032.postman_collection.json                                      |   44 
 b/LEITURA_BE/postman/US033.postman_collection.json                                      |   44 
 b/LEITURA_BE/postman/US034.postman_collection.json                                      |   45 
 b/LEITURA_BE/postman/US035.postman_collection.json                                      |   43 
 b/LEITURA_BE/postman/US036.postman_collection.json                                      |   43 
 b/LEITURA_BE/postman/US037.postman_collection.json                                      |   44 
 b/LEITURA_BE/services/clients/catalogo.WebService.js                                    |   38 
 b/README.md                                                                             |   70 
 103 files changed, 25753 insertions(+), 44 deletions(-), 56 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit 27e4527fd4aba9cba01a26b9c6483720ffb2adcc	refs/remotes/origin/Luis (origin/Luis)
Author: Luis Oliveira <1241734@isep.ipp.pt>
Date:   Sun Nov 22 21:10:48 2026 +0000

    #94 #95 #96 #97 #98 #99 #100 #101 #102 #103 #104 #108 #109 #110 #111 #112 #113 Resolução de erros

M	CATALOGO_BE/Models/DTO/PendingTasks_dto.cs
M	CATALOGO_BE/Services/PublicationService.cs
M	DOGEAR_FE/src/app/Components/change-request-comparison/change-request-comparison.css
M	DOGEAR_FE/src/app/Components/change-request-comparison/change-request-comparison.html
A	DOGEAR_FE/src/app/Components/curator-access/curator-access.css
A	DOGEAR_FE/src/app/Components/curator-access/curator-access.html
A	DOGEAR_FE/src/app/Components/curator-access/curator-access.ts
M	DOGEAR_FE/src/app/Components/curator-menu/curator-menu.html
M	DOGEAR_FE/src/app/Components/public-menu/public-menu.html
A	DOGEAR_FE/src/app/Components/publisher-access/publisher-access.css
A	DOGEAR_FE/src/app/Components/publisher-access/publisher-access.html
A	DOGEAR_FE/src/app/Components/publisher-access/publisher-access.ts
M	DOGEAR_FE/src/app/Components/publisher-menu/publisher-menu.html
M	DOGEAR_FE/src/app/Components/reading-annotations/reading-annotations.html
A	DOGEAR_FE/src/app/Components/reading-annotations/reading-annotations.spec.ts
M	DOGEAR_FE/src/app/Components/reading-annotations/reading-annotations.ts
M	DOGEAR_FE/src/app/Components/reading-view/reading-view.html
M	DOGEAR_FE/src/app/Components/reading-view/reading-view.ts
A	DOGEAR_FE/src/app/Models/curator.ts
M	DOGEAR_FE/src/app/Models/pending-tasks.ts
M	DOGEAR_FE/src/app/Services/curator.service.ts
M	DOGEAR_FE/src/app/app.routes.ts

commit 8ae986e0e83706b28d40ec447874150d1c801e48	refs/remotes/origin/1241146
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Fri Nov 20 14:23:15 2026 +0000

    Implementação da US42, US43, US44, US45

A	DOGEAR_FE/src/app/Components/catalog-listing/catalog-listing.css
A	DOGEAR_FE/src/app/Components/catalog-listing/catalog-listing.html
A	DOGEAR_FE/src/app/Components/catalog-listing/catalog-listing.ts
A	DOGEAR_FE/src/app/Components/public-menu/public-menu.css
A	DOGEAR_FE/src/app/Components/public-menu/public-menu.html
A	DOGEAR_FE/src/app/Components/public-menu/public-menu.ts
A	DOGEAR_FE/src/app/Components/publication-detail/publication-detail.css
A	DOGEAR_FE/src/app/Components/publication-detail/publication-detail.html
A	DOGEAR_FE/src/app/Components/publication-detail/publication-detail.ts
M	DOGEAR_FE/src/app/Components/reader-menu/reader-menu.html
A	DOGEAR_FE/src/app/Components/reader-profile/reader-profile.css
A	DOGEAR_FE/src/app/Components/reader-profile/reader-profile.html
A	DOGEAR_FE/src/app/Components/reader-profile/reader-profile.ts
A	DOGEAR_FE/src/app/Components/reader-registration/reader-registration.css
A	DOGEAR_FE/src/app/Components/reader-registration/reader-registration.html
A	DOGEAR_FE/src/app/Components/reader-registration/reader-registration.ts
A	DOGEAR_FE/src/app/Models/catalog-detail.ts
A	DOGEAR_FE/src/app/Models/catalog-filters.ts
A	DOGEAR_FE/src/app/Models/public-comment.ts
A	DOGEAR_FE/src/app/Models/reader.ts
A	DOGEAR_FE/src/app/Models/reviews-summary.ts
M	DOGEAR_FE/src/app/Services/catalog.service.ts
A	DOGEAR_FE/src/app/Services/reader.service.ts
A	DOGEAR_FE/src/app/Services/review.service.ts
M	DOGEAR_FE/src/app/app.routes.ts

commit 482f2d83d40ad97105e50e19df707ca4736229d2	refs/tags/Sprint_2
Author: Luis Oliveira <1241734@isep.ipp.pt>
Date:   Sun Nov 8 22:08:23 2026 +0000

    Realizei alguma resolução de erros(commit foi mal no ultimo)

A	CATALOGO_BE/Controllers/CuratorsController.cs
M	CATALOGO_BE/Controllers/PublicationsController.cs
A	CATALOGO_BE/Migrations/20261108213233_AddCurators.Designer.cs
A	CATALOGO_BE/Migrations/20261108213233_AddCurators.cs
M	CATALOGO_BE/Migrations/CatalogContextModelSnapshot.cs
M	CATALOGO_BE/Models/CatalogContext.cs
A	CATALOGO_BE/Models/Curator.cs
A	CATALOGO_BE/Models/DTO/Curator2create_dto.cs
A	CATALOGO_BE/Models/DTO/Curator2detail_dto.cs
M	CATALOGO_BE/Models/DTO/Publication2approve_dto.cs
M	CATALOGO_BE/Models/Publication.cs
M	CATALOGO_BE/Models/PublicationChangeRequest.cs
A	CATALOGO_BE/Repositories/CuratorRepository.cs
M	CATALOGO_BE/Repositories/PublicationRepository.cs
A	CATALOGO_BE/Services/CuratorService.cs
M	CATALOGO_BE/Services/GenreService.cs
M	CATALOGO_BE/Services/PublicationService.cs
M	CATALOGO_BE/Services/PublicationTypeService.cs
M	CATALOGO_BE/Services/PublisherService.cs
M	CATALOGO_BE/Services/SubscriptionPlanService.cs
A	CATALOGO_BE/postman/US001.postman_collection.json
A	CATALOGO_BE/postman/US002.postman_collection.json
A	CATALOGO_BE/postman/US003.postman_collection.json
A	CATALOGO_BE/postman/US004.postman_collection.json
A	CATALOGO_BE/postman/US005.postman_collection.json
A	CATALOGO_BE/postman/US006.postman_collection.json
A	CATALOGO_BE/postman/US007.postman_collection.json
A	CATALOGO_BE/postman/US008.postman_collection.json
A	CATALOGO_BE/postman/US009.postman_collection.json
A	CATALOGO_BE/postman/US010.postman_collection.json
A	CATALOGO_BE/postman/US011.postman_collection.json
A	CATALOGO_BE/postman/US012.postman_collection.json
A	CATALOGO_BE/postman/US013.postman_collection.json
A	CATALOGO_BE/postman/US014.postman_collection.json
A	CATALOGO_BE/postman/US015.postman_collection.json
A	CATALOGO_BE/postman/US016.postman_collection.json
A	CATALOGO_BE/postman/US017.postman_collection.json
A	LEITURA_BE/postman/US022.postman_collection.json
A	LEITURA_BE/postman/US023.postman_collection.json
A	LEITURA_BE/postman/US024.postman_collection.json
A	LEITURA_BE/postman/US025.postman_collection.json
M	LEITURA_BE/postman/US026.postman_collection.json
M	LEITURA_BE/postman/US027.postman_collection.json
M	LEITURA_BE/postman/US028.postman_collection.json
A	LEITURA_BE/postman/US029.postman_collection.json
A	LEITURA_BE/postman/US030.postman_collection.json
A	LEITURA_BE/postman/US031.postman_collection.json
M	LEITURA_BE/postman/US032.postman_collection.json
M	LEITURA_BE/postman/US033.postman_collection.json
M	LEITURA_BE/postman/US034.postman_collection.json
M	LEITURA_BE/postman/US035.postman_collection.json
M	LEITURA_BE/postman/US036.postman_collection.json
M	LEITURA_BE/postman/US037.postman_collection.json
A	LEITURA_BE/services/clients/catalogo.WebService.js
M	README.md

commit f1cebe4a3a099c3e91a0f86998f25c1c18528bda	refs/tags/Sprint_2
Author: Luis Oliveira <1241734@isep.ipp.pt>
Date:   Sun Nov 8 22:00:41 2026 +0000

    Realizei resolução de alguns erros

D	LEITURA_BE/services/clients/catalogo.WebService.js
</pre>

</details>

#### 1241854@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 CATALOGO_BE/postman/US009.postman_collection.json                             |    3 
 DOGEAR_FE/src/app/Components/library-listing/library-listing.css              |   40 ++++
 DOGEAR_FE/src/app/Components/library-listing/library-listing.html             |   57 ++++++
 DOGEAR_FE/src/app/Components/library-listing/library-listing.ts               |   64 +++++++
 DOGEAR_FE/src/app/Components/reader-catalog/reader-catalog.css                |   40 ++++
 DOGEAR_FE/src/app/Components/reader-catalog/reader-catalog.html               |   58 ++++++
 DOGEAR_FE/src/app/Components/reader-catalog/reader-catalog.ts                 |   61 +++++++
 DOGEAR_FE/src/app/Components/reader-menu/reader-menu.css                      |   12 +
 DOGEAR_FE/src/app/Components/reader-menu/reader-menu.html                     |    6 
 DOGEAR_FE/src/app/Components/reader-menu/reader-menu.ts                       |   12 +
 DOGEAR_FE/src/app/Components/shelves-listing/shelves-listing.css              |   44 +++++
 DOGEAR_FE/src/app/Components/shelves-listing/shelves-listing.html             |   48 +++++
 DOGEAR_FE/src/app/Components/shelves-listing/shelves-listing.ts               |   87 ++++++++++
 DOGEAR_FE/src/app/Components/subscriptions-listing/subscriptions-listing.css  |   31 +++
 DOGEAR_FE/src/app/Components/subscriptions-listing/subscriptions-listing.html |   67 +++++++
 DOGEAR_FE/src/app/Components/subscriptions-listing/subscriptions-listing.ts   |   61 +++++++
 DOGEAR_FE/src/app/Models/catalog-item.ts                                      |   11 +
 DOGEAR_FE/src/app/Models/catalog-page.ts                                      |   10 +
 DOGEAR_FE/src/app/Models/library-item.ts                                      |   15 +
 DOGEAR_FE/src/app/Models/shelf.ts                                             |    8 
 DOGEAR_FE/src/app/Models/subscription-plan.ts                                 |   10 +
 DOGEAR_FE/src/app/Models/subscription.ts                                      |   13 +
 DOGEAR_FE/src/app/Services/catalog.service.ts                                 |   20 ++
 DOGEAR_FE/src/app/Services/library.service.ts                                 |   31 +++
 DOGEAR_FE/src/app/Services/shelf.service.ts                                   |   35 ++++
 DOGEAR_FE/src/app/Services/subscription-plan.service.ts                       |   15 +
 DOGEAR_FE/src/app/Services/subscription.service.ts                            |   28 +++
 DOGEAR_FE/src/app/Utils/error-message.ts                                      |   17 +
 DOGEAR_FE/src/app/app.config.ts                                               |    2 
 DOGEAR_FE/src/app/app.routes.ts                                               |   11 +
 LEITURA_BE/postman/US024.postman_collection.json                              |    2 
 LEITURA_BE/postman/US025.postman_collection.json                              |    4 
 LEITURA_BE/postman/US026.postman_collection.json                              |    1 
 LEITURA_BE/postman/US027.postman_collection.json                              |    1 
 LEITURA_BE/postman/US028.postman_collection.json                              |    1 
 LEITURA_BE/postman/US032.postman_collection.json                              |    1 
 LEITURA_BE/postman/US033.postman_collection.json                              |    1 
 LEITURA_BE/postman/US034.postman_collection.json                              |    1 
 38 files changed, 911 insertions(+), 18 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit f9360d98d9b939511398ea2e954f01f614a377fc	refs/remotes/origin/1241146
Author: luanaalmeida00 <1241854@isep.ipp.pt>
Date:   Wed Nov 18 12:25:30 2026 +0000

    juntei neste commit as US042, US043, US044 e US045 (subscrições, catálogo do leitor, biblioteca e estantes). #98 #99 #100 #101

A	DOGEAR_FE/src/app/Components/library-listing/library-listing.css
A	DOGEAR_FE/src/app/Components/library-listing/library-listing.html
A	DOGEAR_FE/src/app/Components/library-listing/library-listing.ts
A	DOGEAR_FE/src/app/Components/reader-catalog/reader-catalog.css
A	DOGEAR_FE/src/app/Components/reader-catalog/reader-catalog.html
A	DOGEAR_FE/src/app/Components/reader-catalog/reader-catalog.ts
A	DOGEAR_FE/src/app/Components/reader-menu/reader-menu.css
A	DOGEAR_FE/src/app/Components/reader-menu/reader-menu.html
A	DOGEAR_FE/src/app/Components/reader-menu/reader-menu.ts
A	DOGEAR_FE/src/app/Components/shelves-listing/shelves-listing.css
A	DOGEAR_FE/src/app/Components/shelves-listing/shelves-listing.html
A	DOGEAR_FE/src/app/Components/shelves-listing/shelves-listing.ts
A	DOGEAR_FE/src/app/Components/subscriptions-listing/subscriptions-listing.css
A	DOGEAR_FE/src/app/Components/subscriptions-listing/subscriptions-listing.html
A	DOGEAR_FE/src/app/Components/subscriptions-listing/subscriptions-listing.ts
A	DOGEAR_FE/src/app/Models/catalog-item.ts
A	DOGEAR_FE/src/app/Models/catalog-page.ts
A	DOGEAR_FE/src/app/Models/library-item.ts
A	DOGEAR_FE/src/app/Models/shelf.ts
A	DOGEAR_FE/src/app/Models/subscription-plan.ts
A	DOGEAR_FE/src/app/Models/subscription.ts
A	DOGEAR_FE/src/app/Services/catalog.service.ts
A	DOGEAR_FE/src/app/Services/library.service.ts
A	DOGEAR_FE/src/app/Services/shelf.service.ts
A	DOGEAR_FE/src/app/Services/subscription-plan.service.ts
A	DOGEAR_FE/src/app/Services/subscription.service.ts
A	DOGEAR_FE/src/app/Utils/error-message.ts
M	DOGEAR_FE/src/app/app.config.ts
M	DOGEAR_FE/src/app/app.routes.ts

commit 5c212eb95b2b63117c90581784d4d885359da657	refs/tags/Sprint_2
Author: luanaalmeida00 <1241854@isep.ipp.pt>
Date:   Sun Nov 8 22:45:30 2026 +0000

    estive a dar fix em algumas colecoes do postman que estavam a dar erro

M	CATALOGO_BE/postman/US009.postman_collection.json
M	LEITURA_BE/postman/US024.postman_collection.json
M	LEITURA_BE/postman/US025.postman_collection.json
M	LEITURA_BE/postman/US026.postman_collection.json
M	LEITURA_BE/postman/US027.postman_collection.json
M	LEITURA_BE/postman/US028.postman_collection.json
M	LEITURA_BE/postman/US032.postman_collection.json
M	LEITURA_BE/postman/US033.postman_collection.json
M	LEITURA_BE/postman/US034.postman_collection.json
</pre>

</details>

