# Commits by author
#### 1241038@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /LEITURA_BE/services/highlight.service.js           |   61 ++++++++++++
 LEITURA_BE/.env.example                             |    1 
 LEITURA_BE/app.js                                   |    5 +
 b/LEITURA_BE/.env.example                           |    1 
 b/LEITURA_BE/app.js                                 |    4 
 b/LEITURA_BE/controllers/highlight.controller.js    |   18 +++
 b/LEITURA_BE/controllers/note.controller.js         |   22 ++++
 b/LEITURA_BE/controllers/review.controller.js       |   13 ++
 b/LEITURA_BE/middleware.js                          |    4 
 b/LEITURA_BE/models/DTO/highlight.dto.js            |   19 +++
 b/LEITURA_BE/models/DTO/note.dto.js                 |   21 ++++
 b/LEITURA_BE/models/DTO/review.dto.js               |   15 +++
 b/LEITURA_BE/models/highlight.js                    |   47 +++++++++
 b/LEITURA_BE/models/note.js                         |   29 +++++
 b/LEITURA_BE/models/review.js                       |   47 +++++++++
 b/LEITURA_BE/repositories/highlight.repository.js   |   21 ++++
 b/LEITURA_BE/repositories/note.repository.js        |   39 ++++++++
 b/LEITURA_BE/repositories/review.repository.js      |   10 ++
 b/LEITURA_BE/routes/highlight.routes.js             |   49 ++++++++++
 b/LEITURA_BE/routes/note.routes.js                  |   68 ++++++++++++++
 b/LEITURA_BE/routes/review.routes.js                |   39 ++++++++
 b/LEITURA_BE/services/clients/catalogo-be.client.js |   33 ++++++
 b/LEITURA_BE/services/highlight.service.js          |   13 ++
 b/LEITURA_BE/services/note.service.js               |   97 ++++++++++++++++++++
 b/LEITURA_BE/services/review.service.js             |   68 ++++++++++++++
 25 files changed, 738 insertions(+), 6 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit f083c0ca5a58e9e27ba9ecaa10662053e89cd324	refs/remotes/origin/1241038_branch
Author: 1241038-CT <1241038@isep.ipp.pt>
Date:   Fri Oct 30 17:27:30 2026 +0000

    US031: avaliar uma publicação cuja leitura foi concluída (LEITURA_BE)
    
    - POST /api/readers/:readerId/publications/:publicationId/reviews: classificação inteira de 1 a 5, comentário opcional (1–1000 caracteres) e hasSpoilers; o comentário fica PENDENTE
    - só é possível se a publicação estiver na biblioteca do leitor (404) com a leitura CONCLUÍDA (409) e se o leitor ainda não a tiver avaliado (409, também garantido pelo índice único reader+publicationId)
    - GET no mesmo caminho devolve a avaliação do leitor a essa publicação (404 se não existir)
    - hasSpoilers só é aceite com comentário; campos desconhecidos são rejeitados (400)
    - novo modelo Review com o comentário como subdocumento (texto, spoilers, estado); remover a publicação da biblioteca (US025) não elimina a avaliação
    - middleware.js: corpo com JSON mal formado passa a dar 400 em vez de 500 em todas as rotas

M	LEITURA_BE/app.js
A	LEITURA_BE/controllers/review.controller.js
M	LEITURA_BE/middleware.js
A	LEITURA_BE/models/DTO/review.dto.js
A	LEITURA_BE/models/review.js
A	LEITURA_BE/repositories/review.repository.js
A	LEITURA_BE/routes/review.routes.js
A	LEITURA_BE/services/review.service.js

commit de4d9225acd63b0fdcf037871a82ca10327731c9	refs/remotes/origin/1241038_branch
Author: 1241038-CT <1241038@isep.ipp.pt>
Date:   Fri Oct 30 16:53:13 2026 +0000

    US030: criar, listar, alterar e eliminar notas numa publicação (LEITURA_BE)
    
    Notas associadas a uma posição ou a um destaque, numa publicação da biblioteca pessoal do leitor.
    
    Endpoints (/api/readers/:readerId/publications/:publicationId/notes):
    - POST / : cria uma nota com "text" e "position" OU "highlightId" (só um dos dois). Uma nota de destaque fica com a posição do destaque. 201 + Location.
    - GET / : lista as notas ordenadas por posição e data de criação, com filtro opcional ?highlightId=.
    - PATCH /:id : altera só o texto e regista a data da última alteração (lastModifiedDate).
    - DELETE /:id : elimina a nota. 204.
    
    Regras:
    - a publicação tem de estar na biblioteca do leitor (404); a posição é validada entre 1 e a extensão guardada no item da biblioteca, sem pedidos ao CATALOGO_BE;
    - o destaque indicado tem de pertencer ao leitor e à publicação (404);
    - texto obrigatório, de 1 a 2000 caracteres; lastModifiedDate fica a null até à primeira alteração;
    - validação Joi (celebrate) com mensagens em PT.
    
    Ficheiros novos: models/note.js, models/DTO/note.dto.js, repositories/note.repository.js,
    services/note.service.js, controllers/note.controller.js, routes/note.routes.js.
    O repositório já inclui deleteByReaderAndPublication, pronto para a US025.
    
    Alterações:
    - app.js: regista o router das notas;
    - services/highlight.service.js (US029): criar um destaque passa a exigir a publicação na biblioteca (resolve o TODO da US023), e eliminar um destaque elimina as notas associadas;
    - .env.example: removida a linha CATALOGO_BE_URL duplicada.
    
    Testes: coleção Postman US030 nova e US029 atualizada (setup com plano, subscrição ativa e biblioteca).

M	LEITURA_BE/.env.example
M	LEITURA_BE/app.js
A	LEITURA_BE/controllers/note.controller.js
A	LEITURA_BE/models/DTO/note.dto.js
A	LEITURA_BE/models/note.js
A	LEITURA_BE/repositories/note.repository.js
A	LEITURA_BE/routes/note.routes.js
M	LEITURA_BE/services/highlight.service.js
A	LEITURA_BE/services/note.service.js

commit 86730cb3eec4ea7d2af26c5d764158f84ea9ef2a	refs/remotes/origin/1241038_branch
Author: 1241038-CT <1241038@isep.ipp.pt>
Date:   Fri Oct 30 15:58:30 2026 +0000

    US029: criar, listar e eliminar destaques numa publicação (LEITURA_BE)
    
    Implementa a gestão de destaques do leitor numa publicação.
    
    Endpoints (/api/readers/:readerId/publications/:publicationId/highlights):
    - POST /       cria um destaque (posição, texto do excerto e cor) -> 201 + Location
    - GET /        lista os destaques ordenados por posição -> 200
    - DELETE /:id  elimina um destaque do leitor -> 204
    
    Regras:
    - o leitor tem de existir (404)
    - a publicação tem de estar PUBLICADA no catálogo (404) e o seu tipo tem de
      admitir destaques (400), validado junto do CATALOGO_BE
    - a posição tem de estar entre 1 e a extensão da publicação (400)
    - texto obrigatório, até 1000 caracteres
    - cor opcional: AMARELO, VERDE, AZUL, ROSA, LARANJA ou código #RRGGBB,
      guardada em maiúsculas; AMARELO por omissão
    - um destaque só é encontrado/eliminado se pertencer ao leitor e à publicação
    
    Ficheiros:
    - models/highlight.js: schema Highlight, enum HighlightColor, HEX_COLOR_PATTERN
      e índice { reader, publicationId, position }
    - models/DTO/highlight.dto.js: toListing e toDetail
    - services/clients/catalogo-be.client.js: cliente HTTP do CATALOGO_BE
      (GET api/Catalog/{id} e api/PublicationTypes/{value}; 404 -> NotFound,
      falha/timeout -> BadGateway)
    - repositories/highlight.repository.js
    - services/highlight.service.js
    - controllers/highlight.controller.js
    - routes/highlight.routes.js: validação celebrate/Joi com mensagens em PT
    - app.js: monta o router dos destaques
    - .env.example: acrescenta CATALOGO_BE_URL

M	LEITURA_BE/.env.example
M	LEITURA_BE/app.js
A	LEITURA_BE/controllers/highlight.controller.js
A	LEITURA_BE/models/DTO/highlight.dto.js
A	LEITURA_BE/models/highlight.js
A	LEITURA_BE/repositories/highlight.repository.js
A	LEITURA_BE/routes/highlight.routes.js
A	LEITURA_BE/services/clients/catalogo-be.client.js
A	LEITURA_BE/services/highlight.service.js
</pre>

</details>

#### 1241072@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /CATALOGO_BE/Repositories/LeituraRepository.cs       |   28 
 /LEITURA_BE/postman/US035.postman_collection.json    |  911 ++++++++++++
 LEITURA_BE/app.js                                    |    6 
 LEITURA_BE/controllers/review.controller.js          |    1 
 LEITURA_BE/models/DTO/review.dto.js                  |    9 
 LEITURA_BE/repositories/libraryItem.repository.js    |   25 
 LEITURA_BE/routes/review.routes.js                   |    6 
 LEITURA_BE/services/review.service.js                |    1 
 b/CATALOGO_BE/Controllers/CatalogController.cs       |   30 
 b/CATALOGO_BE/Controllers/PublicationsController.cs  |   24 
 b/CATALOGO_BE/Models/DTO/Catalog2detail_dto.cs       |    3 
 b/CATALOGO_BE/Models/DTO/Catalog2listing_dto.cs      |    3 
 b/CATALOGO_BE/Models/DTO/CatalogSearch_dto.cs        |    1 
 b/CATALOGO_BE/Program.cs                             |    7 
 b/CATALOGO_BE/Repositories/LeituraRepository.cs      |   53 
 b/CATALOGO_BE/Services/CatalogService.cs             |  111 +
 b/CATALOGO_BE/Services/PublicationService.cs         |   43 
 b/LEITURA_BE/app.js                                  |    2 
 b/LEITURA_BE/controllers/library.controller.js       |    5 
 b/LEITURA_BE/controllers/review.controller.js        |    6 
 b/LEITURA_BE/controllers/statistics.controller.js    |    6 
 b/LEITURA_BE/controllers/subscription.controller.js  |    7 
 b/LEITURA_BE/models/DTO/review.dto.js                |    7 
 b/LEITURA_BE/models/DTO/statistics.dto.js            |   23 
 b/LEITURA_BE/postman/US035.postman_collection.json   |    1 
 b/LEITURA_BE/postman/US036.postman_collection.json   |  797 +++++++++++
 b/LEITURA_BE/postman/US037.postman_collection.json   | 1332 +++++++++++++++++++
 b/LEITURA_BE/repositories/libraryItem.repository.js  |    5 
 b/LEITURA_BE/repositories/review.repository.js       |   14 
 b/LEITURA_BE/routes/library.routes.js                |   13 
 b/LEITURA_BE/routes/review.routes.js                 |   13 
 b/LEITURA_BE/routes/statistics.routes.js             |   18 
 b/LEITURA_BE/routes/subscription.routes.js           |    5 
 b/LEITURA_BE/services/clients/catalogo.WebService.js |    6 
 b/LEITURA_BE/services/library.service.js             |    5 
 b/LEITURA_BE/services/review.service.js              |    9 
 b/LEITURA_BE/services/statistics.service.js          |   31 
 b/LEITURA_BE/services/subscription.service.js        |    7 
 38 files changed, 3535 insertions(+), 39 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit d83e69d111de3d4af272d162a83fea38b239347b	refs/remotes/origin/Ines (origin/Ines)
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

commit 1203b7c3ce93dd98db078c1122dfef1e4b3b1535	refs/remotes/origin/Ines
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

commit 681e04f89230aee0843810f5741622692fbc9c58	refs/remotes/origin/Ines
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
 LEITURA_BE/controllers/review.controller.js        |   54 
 LEITURA_BE/repositories/review.repository.js       |   51 
 LEITURA_BE/routes/review.routes.js                 |   50 
 LEITURA_BE/services/review.service.js              |   92 
 b/LEITURA_BE/controllers/review.controller.js      |   11 
 b/LEITURA_BE/models/DTO/review.dto.js              |   16 
 b/LEITURA_BE/models/review.js                      |    2 
 b/LEITURA_BE/postman/US032.postman_collection.json | 1774 +++++++++++++++++
 b/LEITURA_BE/postman/US033.postman_collection.json | 1829 +++++++++++++++++
 b/LEITURA_BE/postman/US034.postman_collection.json | 2170 +++++++++++++++++++++
 b/LEITURA_BE/repositories/review.repository.js     |   29 
 b/LEITURA_BE/routes/review.routes.js               |   13 
 b/LEITURA_BE/services/review.service.js            |   13 
 13 files changed, 6082 insertions(+), 22 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit 7bb76b633a5c9d4ad66855f213702237c7135542	refs/remotes/origin/1241146 (origin/1241146)
Author: joaolopes1146 <1241146@isep.ipp.pt>
Date:   Sun Nov 8 15:04:14 2026 +0000

    testes postman para US032, US033, US034

A	LEITURA_BE/postman/US032.postman_collection.json
A	LEITURA_BE/postman/US033.postman_collection.json
A	LEITURA_BE/postman/US034.postman_collection.json

commit dccd2550656311224fb39b0eee615b8ea5e7755d	refs/remotes/origin/1241146
Author: joaolopes1146 <1241146@isep.ipp.pt>
Date:   Sat Oct 31 17:46:08 2026 +0000

    feat: implementa US034 (consulta publica de medias e comentarios aprovados)

M	LEITURA_BE/controllers/review.controller.js
M	LEITURA_BE/repositories/review.repository.js
M	LEITURA_BE/routes/review.routes.js
M	LEITURA_BE/services/review.service.js

commit 1964730c06da839097fa3f04a3f9d000a357b3ae	refs/remotes/origin/1241146
Author: joaolopes1146 <1241146@isep.ipp.pt>
Date:   Sat Oct 31 10:34:28 2026 +0000

    feat: implementa US033 (listar e moderar comentários)

M	LEITURA_BE/controllers/review.controller.js
M	LEITURA_BE/models/DTO/review.dto.js
M	LEITURA_BE/models/review.js
M	LEITURA_BE/repositories/review.repository.js
M	LEITURA_BE/routes/review.routes.js
M	LEITURA_BE/services/review.service.js

commit 83ddc8c4683915de3879750453698b070b29289b	refs/remotes/origin/1241146
Author: joaolopes1146 <1241146@isep.ipp.pt>
Date:   Sat Oct 31 10:19:03 2026 +0000

    feat: implementa US032 (alterar e eliminar avaliações)

M	LEITURA_BE/controllers/review.controller.js
M	LEITURA_BE/repositories/review.repository.js
M	LEITURA_BE/routes/review.routes.js
M	LEITURA_BE/services/review.service.js
</pre>

</details>

#### 1241173@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /LEITURA_BE/app.js                                  |   20 
 LEITURA_BE/app.js                                   |    4 
 b/LEITURA_BE/.env.example                           |    1 
 b/LEITURA_BE/.gitignore                             |    2 
 b/LEITURA_BE/app.js                                 |    2 
 b/LEITURA_BE/controllers/bookmark.controller.js     |   18 
 b/LEITURA_BE/controllers/reading.controller.js      |    9 
 b/LEITURA_BE/controllers/shelf.controller.js        |   31 
 b/LEITURA_BE/middleware.js                          |   19 
 b/LEITURA_BE/models/DTO/bookmark.dto.js             |    9 
 b/LEITURA_BE/models/DTO/reading.dto.js              |   11 
 b/LEITURA_BE/models/DTO/shelf.dto.js                |    8 
 b/LEITURA_BE/models/bookmark.js                     |    1 
 b/LEITURA_BE/models/shelf.js                        |    1 
 b/LEITURA_BE/package-lock.json                      | 1165 ++++++++++++++
 b/LEITURA_BE/package.json                           |   19 
 b/LEITURA_BE/postman/US026.postman_collection.json  | 1622 ++++++++++++++++++++
 b/LEITURA_BE/postman/US027.postman_collection.json  | 1199 ++++++++++++++
 b/LEITURA_BE/postman/US028.postman_collection.json  | 1378 ++++++++++++++++
 b/LEITURA_BE/repositories/bookmark.repository.js    |   28 
 b/LEITURA_BE/repositories/libraryItem.repository.js |    9 
 b/LEITURA_BE/repositories/shelf.repository.js       |   40 
 b/LEITURA_BE/routes/bookmark.routes.js              |   44 
 b/LEITURA_BE/routes/reading.routes.js               |   25 
 b/LEITURA_BE/routes/shelf.routes.js                 |   60 
 b/LEITURA_BE/server.js                              |    7 
 b/LEITURA_BE/services/bookmark.service.js           |   64 
 b/LEITURA_BE/services/reading.service.js            |   65 
 b/LEITURA_BE/services/shelf.service.js              |   93 +
 b/LEITURA_BE/utils/exceptions.js                    |   43 
 30 files changed, 5993 insertions(+), 4 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit ed33fb953159fcdf9010ce9ddb46693a851d7f4b	refs/remotes/origin/1241173 (origin/1241173)
Author: 1241173 <1241173@isep.ipp.pt>
Date:   Mon Nov 2 18:17:53 2026 +0000

    #51 Implementa a US028 (marcadores)
    
    - criar, listar e eliminar marcadores em /api/readers/:readerId/publications/:publicationId/bookmarks
    - posição obrigatória entre 1 e a extensão da publicação (400 se inválida), etiqueta opcional até 100 caracteres
    - listagem ordenada por posição
    - só em publicações da biblioteca do leitor (404); um marcador por posição em cada publicação (409)
    - completa o modelo Bookmark criado na US025 (a remoção da publicação continua a eliminar os marcadores)
    - coleção Postman US028 com preparação dos dados e 22 testes automáticos

M	LEITURA_BE/app.js
A	LEITURA_BE/controllers/bookmark.controller.js
A	LEITURA_BE/models/DTO/bookmark.dto.js
M	LEITURA_BE/models/bookmark.js
A	LEITURA_BE/postman/US028.postman_collection.json
M	LEITURA_BE/repositories/bookmark.repository.js
A	LEITURA_BE/routes/bookmark.routes.js
A	LEITURA_BE/services/bookmark.service.js

commit f04acd5436cbe9decd385ee52da7b990d26671b0	refs/remotes/origin/1241173
Author: 1241173 <1241173@isep.ipp.pt>
Date:   Mon Nov 2 18:06:05 2026 +0000

    #50 Implementa a US027 (ler página seguinte ou anterior)
    
    - POST /api/readers/:readerId/library/:publicationId/pages/next e /previous
    - devolve o texto da página e atualiza a posição atual e a data da última leitura
    - estado: POR LER -> EM LEITURA ao começar, CONCLUÍDA ao chegar à última página
      (uma leitura concluída continua CONCLUÍDA se o leitor voltar atrás)
    - 409 antes da primeira página / depois da última; 404 se a publicação não estiver na biblioteca
    - o texto da página é gerado (o CATALOGO_BE não guarda o conteúdo das páginas)
    - coleção Postman US027 com preparação dos dados e 18 testes automáticos

M	LEITURA_BE/app.js
A	LEITURA_BE/controllers/reading.controller.js
A	LEITURA_BE/models/DTO/reading.dto.js
A	LEITURA_BE/postman/US027.postman_collection.json
M	LEITURA_BE/repositories/libraryItem.repository.js
A	LEITURA_BE/routes/reading.routes.js
A	LEITURA_BE/services/reading.service.js

commit 09f0bd4bfcd2aa5f3de4dc0c9bb0fc67c5a41d16	refs/remotes/origin/1241146
Author: 1241173 <1241173@isep.ipp.pt>
Date:   Sun Nov 1 12:40:17 2026 +0000

    #49 Implementa a US026 (estantes pessoais)
    
    - CRUD de estantes em /api/readers/:readerId/shelves: criar, listar, renomear (PATCH) e eliminar
    - nome único por leitor, sem distinguir maiúsculas (ex.: "Favoritos" = "favoritos") -> 409
    - adicionar/retirar publicações da biblioteca do leitor em /shelves/:id/publications
      (404 se não estiver na biblioteca, 409 se já estiver na estante)
    - eliminar uma estante não remove as publicações da biblioteca
    - coleção Postman US026 com preparação dos dados e 25 testes automáticos

M	LEITURA_BE/app.js
A	LEITURA_BE/controllers/shelf.controller.js
A	LEITURA_BE/models/DTO/shelf.dto.js
M	LEITURA_BE/models/shelf.js
A	LEITURA_BE/postman/US026.postman_collection.json
M	LEITURA_BE/repositories/shelf.repository.js
A	LEITURA_BE/routes/shelf.routes.js
A	LEITURA_BE/services/shelf.service.js

commit 64ffcb2c1567920b06952f3b7d3073d39abe448b	refs/remotes/origin/1241146
Author: 1241173 <1241173@isep.ipp.pt>
Date:   Mon Oct 26 13:29:17 2026 +0000

    chore: estrutura LEITURA_BE (Node.js, Express 5)
    
    Estrutura em camadas: routes -> controllers -> services -> repositories -> models (+ DTO). Inclui server.js (arranque do servidor), app.js (Express, 404 e tratamento de erros), middleware.js (requestLogger e errorHandler), utils/exceptions.js e .env.example. Mongoose instalado; ligação à base de dados fica para um commit seguinte. Sem user stories implementadas.

A	LEITURA_BE/.env.example
A	LEITURA_BE/.gitignore
A	LEITURA_BE/app.js
A	LEITURA_BE/controllers/.gitkeep
A	LEITURA_BE/middleware.js
A	LEITURA_BE/models/DTO/.gitkeep
A	LEITURA_BE/package-lock.json
A	LEITURA_BE/package.json
A	LEITURA_BE/repositories/.gitkeep
A	LEITURA_BE/routes/.gitkeep
A	LEITURA_BE/server.js
A	LEITURA_BE/services/.gitkeep
A	LEITURA_BE/utils/exceptions.js
</pre>

</details>

#### 1241734@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /CATALOGO_BE/Migrations/CatalogContextModelSnapshot.cs            |  420 ++
 /CATALOGO_BE/Models/CatalogContext.cs                             |   56 
 /LEITURA_BE/controllers/reader.controller.js                      |    9 
 /LEITURA_BE/routes/reader.routes.js                               |   19 
 /LEITURA_BE/services/reader.service.js                            |   14 
 CATALOGO_BE/CATALOGO_BE.csproj                                    |   20 
 CATALOGO_BE/Controllers/AuthorsController.cs                      |    3 
 CATALOGO_BE/Controllers/CatalogController.cs                      |    3 
 CATALOGO_BE/Controllers/GenresController.cs                       |    2 
 CATALOGO_BE/Controllers/PublicationTypesController.cs             |    2 
 CATALOGO_BE/Controllers/PublicationsController.cs                 |   24 
 CATALOGO_BE/Controllers/PublishersController.cs                   |    2 
 CATALOGO_BE/Controllers/SubscriptionPlansController.cs            |    2 
 CATALOGO_BE/Models/Author.cs                                      |   13 
 CATALOGO_BE/Models/CatalogContext.cs                              |    9 
 CATALOGO_BE/Models/DTO/Author2detail_dto.cs                       |    1 
 CATALOGO_BE/Models/DTO/Author2listing_dto.cs                      |    1 
 CATALOGO_BE/Models/DTO/Catalog2detail_dto.cs                      |    1 
 CATALOGO_BE/Models/DTO/Catalog2listing_dto.cs                     |    1 
 CATALOGO_BE/Models/DTO/Genre2detail_dto.cs                        |    1 
 CATALOGO_BE/Models/DTO/Genre2listing_dto.cs                       |    1 
 CATALOGO_BE/Models/DTO/PendingTasks_dto.cs                        |    3 
 CATALOGO_BE/Models/DTO/Publication2create_dto.cs                  |    4 
 CATALOGO_BE/Models/DTO/Publication2detail_dto.cs                  |    1 
 CATALOGO_BE/Models/DTO/Publication2listing_dto.cs                 |    1 
 CATALOGO_BE/Models/DTO/Publication2update_dto.cs                  |    4 
 CATALOGO_BE/Models/DTO/PublicationChangeRequest2detail_dto.cs     |    2 
 CATALOGO_BE/Models/DTO/PublicationType2detail_dto.cs              |    1 
 CATALOGO_BE/Models/DTO/PublicationType2listing_dto.cs             |    1 
 CATALOGO_BE/Models/DTO/Publisher2detail_dto.cs                    |    1 
 CATALOGO_BE/Models/DTO/Publisher2listing_dto.cs                   |    1 
 CATALOGO_BE/Models/DTO/SubscriptionPlan2create_dto.cs             |    1 
 CATALOGO_BE/Models/DTO/SubscriptionPlan2detail_dto.cs             |    1 
 CATALOGO_BE/Models/DTO/SubscriptionPlan2listing_dto.cs            |    1 
 CATALOGO_BE/Models/DTO/SubscriptionPlan2public_dto.cs             |    1 
 CATALOGO_BE/Models/DTO/SubscriptionPlan2update_dto.cs             |    1 
 CATALOGO_BE/Models/Database.cs                                    |   52 
 CATALOGO_BE/Models/Genre.cs                                       |   19 
 CATALOGO_BE/Models/Publication.cs                                 |  132 
 CATALOGO_BE/Models/PublicationChangeRequest.cs                    |   40 
 CATALOGO_BE/Models/PublicationType.cs                             |   24 
 CATALOGO_BE/Models/SubscriptionPlan.cs                            |   32 
 CATALOGO_BE/Models/publisher.cs                                   |   28 
 CATALOGO_BE/Program.cs                                            |   18 
 CATALOGO_BE/Repositories/AuthorRepository.cs                      |   30 
 CATALOGO_BE/Repositories/GenreRepository.cs                       |   35 
 CATALOGO_BE/Repositories/IPublicationRepository.cs                |    2 
 CATALOGO_BE/Repositories/PublicationRepository.cs                 |  142 
 CATALOGO_BE/Repositories/PublicationTypeRepository.cs             |   27 
 CATALOGO_BE/Repositories/PublisherRepository.cs                   |   29 
 CATALOGO_BE/Repositories/SubscriptionPlanRepository.cs            |   32 
 CATALOGO_BE/Services/AuthorService.cs                             |   11 
 CATALOGO_BE/Services/CatalogService.cs                            |    3 
 CATALOGO_BE/Services/GenreService.cs                              |   30 
 CATALOGO_BE/Services/PublicationService.cs                        |   82 
 CATALOGO_BE/Services/PublicationTypeService.cs                    |   30 
 CATALOGO_BE/Services/PublisherService.cs                          |   20 
 CATALOGO_BE/Services/SubscriptionPlanService.cs                   |   42 
 LEITURA_BE/app.js                                                 |    2 
 LEITURA_BE/controllers/subscription.controller.js                 |    8 
 LEITURA_BE/models/subscription.js                                 |    6 
 LEITURA_BE/repositories/reader.repository.js                      |    5 
 LEITURA_BE/repositories/subscription.repository.js                |   19 
 LEITURA_BE/routes/subscription.routes.js                          |   10 
 LEITURA_BE/services/subscription.service.js                       |   45 
 a/CATALOGO_BE/Models/CatalogContext.cs                            |   56 
 a/LEITURA_BE/services/clients/catalogo.WebService.js              |   38 
 b/CATALOGO_BE/.config/dotnet-tools.json                           |   13 
 b/CATALOGO_BE/CATALOGO_BE.csproj                                  |    3 
 b/CATALOGO_BE/Controllers/AuthorsController.cs                    |    3 
 b/CATALOGO_BE/Controllers/CatalogController.cs                    |    3 
 b/CATALOGO_BE/Controllers/CuratorsController.cs                   |   60 
 b/CATALOGO_BE/Controllers/GenresController.cs                     |    2 
 b/CATALOGO_BE/Controllers/PublicationTypesController.cs           |    2 
 b/CATALOGO_BE/Controllers/PublicationsController.cs               |    4 
 b/CATALOGO_BE/Controllers/PublishersController.cs                 |    2 
 b/CATALOGO_BE/Controllers/SubscriptionPlansController.cs          |    2 
 b/CATALOGO_BE/Migrations/20261028104059_InitialCreate.Designer.cs |  423 ++
 b/CATALOGO_BE/Migrations/20261028104059_InitialCreate.cs          |  372 ++
 b/CATALOGO_BE/Migrations/20261108213233_AddCurators.Designer.cs   |  466 ++
 b/CATALOGO_BE/Migrations/20261108213233_AddCurators.cs            |  129 
 b/CATALOGO_BE/Migrations/CatalogContextModelSnapshot.cs           |   47 
 b/CATALOGO_BE/Models/Author.cs                                    |   13 
 b/CATALOGO_BE/Models/CatalogContext.cs                            |   13 
 b/CATALOGO_BE/Models/Curator.cs                                   |    9 
 b/CATALOGO_BE/Models/DTO/Author2detail_dto.cs                     |    1 
 b/CATALOGO_BE/Models/DTO/Author2listing_dto.cs                    |    1 
 b/CATALOGO_BE/Models/DTO/Catalog2detail_dto.cs                    |    1 
 b/CATALOGO_BE/Models/DTO/Catalog2listing_dto.cs                   |    1 
 b/CATALOGO_BE/Models/DTO/Curator2create_dto.cs                    |    7 
 b/CATALOGO_BE/Models/DTO/Curator2detail_dto.cs                    |    8 
 b/CATALOGO_BE/Models/DTO/Genre2detail_dto.cs                      |    1 
 b/CATALOGO_BE/Models/DTO/Genre2listing_dto.cs                     |    1 
 b/CATALOGO_BE/Models/DTO/PendingTasks_dto.cs                      |    3 
 b/CATALOGO_BE/Models/DTO/Publication2approve_dto.cs               |    1 
 b/CATALOGO_BE/Models/DTO/Publication2create_dto.cs                |    4 
 b/CATALOGO_BE/Models/DTO/Publication2detail_dto.cs                |    1 
 b/CATALOGO_BE/Models/DTO/Publication2listing_dto.cs               |    1 
 b/CATALOGO_BE/Models/DTO/Publication2update_dto.cs                |    4 
 b/CATALOGO_BE/Models/DTO/PublicationChangeRequest2detail_dto.cs   |    2 
 b/CATALOGO_BE/Models/DTO/PublicationType2detail_dto.cs            |    1 
 b/CATALOGO_BE/Models/DTO/PublicationType2listing_dto.cs           |    1 
 b/CATALOGO_BE/Models/DTO/Publisher2detail_dto.cs                  |    1 
 b/CATALOGO_BE/Models/DTO/Publisher2listing_dto.cs                 |    1 
 b/CATALOGO_BE/Models/DTO/SubscriptionPlan2create_dto.cs           |    1 
 b/CATALOGO_BE/Models/DTO/SubscriptionPlan2detail_dto.cs           |    1 
 b/CATALOGO_BE/Models/DTO/SubscriptionPlan2listing_dto.cs          |    1 
 b/CATALOGO_BE/Models/DTO/SubscriptionPlan2public_dto.cs           |    1 
 b/CATALOGO_BE/Models/DTO/SubscriptionPlan2update_dto.cs           |    1 
 b/CATALOGO_BE/Models/Database.cs                                  |   52 
 b/CATALOGO_BE/Models/Genre.cs                                     |   19 
 b/CATALOGO_BE/Models/Publication.cs                               |    1 
 b/CATALOGO_BE/Models/PublicationChangeRequest.cs                  |    1 
 b/CATALOGO_BE/Models/PublicationType.cs                           |   24 
 b/CATALOGO_BE/Models/SubscriptionPlan.cs                          |   32 
 b/CATALOGO_BE/Models/publisher.cs                                 |   28 
 b/CATALOGO_BE/Program.cs                                          |   11 
 b/CATALOGO_BE/Repositories/AuthorRepository.cs                    |   30 
 b/CATALOGO_BE/Repositories/CuratorRepository.cs                   |   44 
 b/CATALOGO_BE/Repositories/GenreRepository.cs                     |   35 
 b/CATALOGO_BE/Repositories/IPublicationRepository.cs              |    2 
 b/CATALOGO_BE/Repositories/PublicationRepository.cs               |    8 
 b/CATALOGO_BE/Repositories/PublicationTypeRepository.cs           |   27 
 b/CATALOGO_BE/Repositories/PublisherRepository.cs                 |   29 
 b/CATALOGO_BE/Repositories/SubscriptionPlanRepository.cs          |   32 
 b/CATALOGO_BE/Services/AuthorService.cs                           |   11 
 b/CATALOGO_BE/Services/CatalogService.cs                          |    3 
 b/CATALOGO_BE/Services/CuratorService.cs                          |   87 
 b/CATALOGO_BE/Services/GenreService.cs                            |    1 
 b/CATALOGO_BE/Services/PublicationService.cs                      |   54 
 b/CATALOGO_BE/Services/PublicationTypeService.cs                  |    1 
 b/CATALOGO_BE/Services/PublisherService.cs                        |    1 
 b/CATALOGO_BE/Services/SubscriptionPlanService.cs                 |    1 
 b/CATALOGO_BE/postman/US001.postman_collection.json               |  538 ++
 b/CATALOGO_BE/postman/US002.postman_collection.json               |  724 ++++
 b/CATALOGO_BE/postman/US003.postman_collection.json               |  762 ++++
 b/CATALOGO_BE/postman/US004.postman_collection.json               |  764 ++++
 b/CATALOGO_BE/postman/US005.postman_collection.json               |  776 ++++
 b/CATALOGO_BE/postman/US006.postman_collection.json               |  264 +
 b/CATALOGO_BE/postman/US007.postman_collection.json               |  541 +++
 b/CATALOGO_BE/postman/US008.postman_collection.json               |  436 ++
 b/CATALOGO_BE/postman/US009.postman_collection.json               |  230 +
 b/CATALOGO_BE/postman/US010.postman_collection.json               | 1801 ++++++++++
 b/CATALOGO_BE/postman/US011.postman_collection.json               |  848 ++++
 b/CATALOGO_BE/postman/US012.postman_collection.json               |  833 ++++
 b/CATALOGO_BE/postman/US013.postman_collection.json               |  732 ++++
 b/CATALOGO_BE/postman/US014.postman_collection.json               |  566 +++
 b/CATALOGO_BE/postman/US015.postman_collection.json               |  652 +++
 b/CATALOGO_BE/postman/US016.postman_collection.json               | 1551 ++++++++
 b/CATALOGO_BE/postman/US017.postman_collection.json               | 1261 +++++++
 b/LEITURA_BE/.env.example                                         |    2 
 b/LEITURA_BE/app.js                                               |    2 
 b/LEITURA_BE/controllers/reader.controller.js                     |   10 
 b/LEITURA_BE/controllers/review.controller.js                     |    6 
 b/LEITURA_BE/controllers/subscription.controller.js               |    5 
 b/LEITURA_BE/models/DTO/reader.dto.js                             |    7 
 b/LEITURA_BE/models/DTO/review.dto.js                             |    2 
 b/LEITURA_BE/models/DTO/subscription.dto.js                       |    1 
 b/LEITURA_BE/models/reader.js                                     |   25 
 b/LEITURA_BE/models/review.js                                     |    2 
 b/LEITURA_BE/models/subscription.js                               |    2 
 b/LEITURA_BE/postman/US018.postman_collection.json                |  249 +
 b/LEITURA_BE/postman/US019.postman_collection.json                |  807 ++++
 b/LEITURA_BE/postman/US020.postman_collection.json                |  900 ++++
 b/LEITURA_BE/postman/US021.postman_collection.json                |  787 ++++
 b/LEITURA_BE/postman/US022.postman_collection.json                |  736 ++++
 b/LEITURA_BE/postman/US023.postman_collection.json                | 1502 ++++++++
 b/LEITURA_BE/postman/US024.postman_collection.json                | 1338 +++++++
 b/LEITURA_BE/postman/US025.postman_collection.json                | 1492 ++++++++
 b/LEITURA_BE/postman/US026.postman_collection.json                |   45 
 b/LEITURA_BE/postman/US027.postman_collection.json                |   44 
 b/LEITURA_BE/postman/US028.postman_collection.json                |   44 
 b/LEITURA_BE/postman/US029.postman_collection.json                | 1658 +++++++++
 b/LEITURA_BE/postman/US030.postman_collection.json                | 1648 +++++++++
 b/LEITURA_BE/postman/US031.postman_collection.json                | 1788 +++++++++
 b/LEITURA_BE/postman/US032.postman_collection.json                |   44 
 b/LEITURA_BE/postman/US033.postman_collection.json                |   44 
 b/LEITURA_BE/postman/US034.postman_collection.json                |   45 
 b/LEITURA_BE/postman/US035.postman_collection.json                |   43 
 b/LEITURA_BE/postman/US036.postman_collection.json                |   43 
 b/LEITURA_BE/postman/US037.postman_collection.json                |   44 
 b/LEITURA_BE/repositories/reader.repository.js                    |    8 
 b/LEITURA_BE/repositories/review.repository.js                    |   11 
 b/LEITURA_BE/repositories/subscription.repository.js              |    9 
 b/LEITURA_BE/routes/reader.routes.js                              |   36 
 b/LEITURA_BE/routes/review.routes.js                              |    7 
 b/LEITURA_BE/routes/subscription.routes.js                        |    5 
 b/LEITURA_BE/server.js                                            |    7 
 b/LEITURA_BE/services/clients/catalogo.WebService.js              |   38 
 b/LEITURA_BE/services/reader.service.js                           |   36 
 b/LEITURA_BE/services/review.service.js                           |    1 
 b/LEITURA_BE/services/subscription.service.js                     |   61 
 b/README.md                                                       |   70 
 193 files changed, 29615 insertions(+), 492 deletions(-), 649 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit 482f2d83d40ad97105e50e19df707ca4736229d2	refs/remotes/origin/Luis (origin/Luis)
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

commit f1cebe4a3a099c3e91a0f86998f25c1c18528bda	refs/remotes/origin/Luis
Author: Luis Oliveira <1241734@isep.ipp.pt>
Date:   Sun Nov 8 22:00:41 2026 +0000

    Realizei resolução de alguns erros

D	LEITURA_BE/services/clients/catalogo.WebService.js

commit 0f5bbce36440204697c9c33a0cf6c7038bc221d9	refs/remotes/origin/1241146
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Sat Oct 31 15:20:48 2026 +0000

    #44 FIz todas as alterações necessárias para a US021

M	LEITURA_BE/controllers/subscription.controller.js
M	LEITURA_BE/models/DTO/subscription.dto.js
M	LEITURA_BE/models/subscription.js
A	LEITURA_BE/postman/US021.postman_collection.json
M	LEITURA_BE/repositories/subscription.repository.js
M	LEITURA_BE/routes/subscription.routes.js
M	LEITURA_BE/services/subscription.service.js

commit d4b54fdf7773eff76d58bb463a522a29f8686635	refs/remotes/origin/1241146
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Sat Oct 31 15:12:38 2026 +0000

    #43 Fiz as alterações necesárias para a implementação da US020 e resolvi alguns erros que não estavam a permitir a aplicação iniciar

M	LEITURA_BE/app.js
M	LEITURA_BE/controllers/review.controller.js
M	LEITURA_BE/controllers/subscription.controller.js
M	LEITURA_BE/models/DTO/review.dto.js
M	LEITURA_BE/models/review.js
M	LEITURA_BE/models/subscription.js
A	LEITURA_BE/postman/US020.postman_collection.json
M	LEITURA_BE/repositories/review.repository.js
M	LEITURA_BE/repositories/subscription.repository.js
M	LEITURA_BE/routes/review.routes.js
M	LEITURA_BE/routes/subscription.routes.js
M	LEITURA_BE/services/review.service.js
M	LEITURA_BE/services/subscription.service.js

commit 9570091aed424291a4d0cb23ca39fb36d44a073f	refs/remotes/origin/1241146
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Fri Oct 30 22:02:23 2026 +0000

    #42 Realizei as alterações necessárias para a implementação da US019

M	LEITURA_BE/controllers/reader.controller.js
A	LEITURA_BE/postman/US019.postman_collection.json
M	LEITURA_BE/repositories/reader.repository.js
M	LEITURA_BE/routes/reader.routes.js
M	LEITURA_BE/services/reader.service.js

commit 604485235554741bbc49107c76f7eb08ee9f646e	refs/remotes/origin/1241146
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Fri Oct 30 21:55:59 2026 +0000

    #41 fiz todas as alterações necessárias para a US018

M	LEITURA_BE/app.js
A	LEITURA_BE/controllers/reader.controller.js
A	LEITURA_BE/models/DTO/reader.dto.js
M	LEITURA_BE/models/reader.js
A	LEITURA_BE/postman/US018.postman_collection.json
M	LEITURA_BE/repositories/reader.repository.js
A	LEITURA_BE/routes/reader.routes.js
A	LEITURA_BE/services/reader.service.js

commit bdc46cf696e9d67473900fe1328708d7b84fab46	refs/remotes/origin/1241146
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Wed Oct 28 11:13:13 2026 +0000

    fiz a ligação a base de dados mongoDB com a LEITURA_BE

M	LEITURA_BE/.env.example
M	LEITURA_BE/server.js

commit 2240b4808bcaaadc43e3073ab85a8a9d5e967291	refs/remotes/origin/1241146
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Wed Oct 28 10:59:40 2026 +0000

    Integrei a base de dados clever cloud com o CATALOGO_BE

A	CATALOGO_BE/.config/dotnet-tools.json
M	CATALOGO_BE/CATALOGO_BE.csproj
A	CATALOGO_BE/Migrations/20261028104059_InitialCreate.Designer.cs
A	CATALOGO_BE/Migrations/20261028104059_InitialCreate.cs
A	CATALOGO_BE/Migrations/CatalogContextModelSnapshot.cs
M	CATALOGO_BE/Models/CatalogContext.cs
M	CATALOGO_BE/Program.cs

commit 50f15087dd9eb54184db3b2d3c132230238dfd48	refs/remotes/origin/1241146
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Wed Oct 28 10:28:10 2026 +0000

    Cometi um erro ao implementar a mongoDB ao CATALOGO_BE, neste commit recuperei o estado da aplicação antes das alterações para depois implementar uma base de dados real em vez de ficar inMemory

M	CATALOGO_BE/CATALOGO_BE.csproj
M	CATALOGO_BE/Controllers/AuthorsController.cs
M	CATALOGO_BE/Controllers/CatalogController.cs
M	CATALOGO_BE/Controllers/GenresController.cs
M	CATALOGO_BE/Controllers/PublicationTypesController.cs
M	CATALOGO_BE/Controllers/PublicationsController.cs
M	CATALOGO_BE/Controllers/PublishersController.cs
M	CATALOGO_BE/Controllers/SubscriptionPlansController.cs
M	CATALOGO_BE/Models/Author.cs
A	CATALOGO_BE/Models/CatalogContext.cs
M	CATALOGO_BE/Models/DTO/Author2detail_dto.cs
M	CATALOGO_BE/Models/DTO/Author2listing_dto.cs
M	CATALOGO_BE/Models/DTO/Catalog2detail_dto.cs
M	CATALOGO_BE/Models/DTO/Catalog2listing_dto.cs
M	CATALOGO_BE/Models/DTO/Genre2detail_dto.cs
M	CATALOGO_BE/Models/DTO/Genre2listing_dto.cs
M	CATALOGO_BE/Models/DTO/PendingTasks_dto.cs
M	CATALOGO_BE/Models/DTO/Publication2create_dto.cs
M	CATALOGO_BE/Models/DTO/Publication2detail_dto.cs
M	CATALOGO_BE/Models/DTO/Publication2listing_dto.cs
M	CATALOGO_BE/Models/DTO/Publication2update_dto.cs
M	CATALOGO_BE/Models/DTO/PublicationChangeRequest2detail_dto.cs
M	CATALOGO_BE/Models/DTO/PublicationType2detail_dto.cs
M	CATALOGO_BE/Models/DTO/PublicationType2listing_dto.cs
M	CATALOGO_BE/Models/DTO/Publisher2detail_dto.cs
M	CATALOGO_BE/Models/DTO/Publisher2listing_dto.cs
M	CATALOGO_BE/Models/DTO/SubscriptionPlan2create_dto.cs
M	CATALOGO_BE/Models/DTO/SubscriptionPlan2detail_dto.cs
M	CATALOGO_BE/Models/DTO/SubscriptionPlan2listing_dto.cs
M	CATALOGO_BE/Models/DTO/SubscriptionPlan2public_dto.cs
M	CATALOGO_BE/Models/DTO/SubscriptionPlan2update_dto.cs
D	CATALOGO_BE/Models/Database.cs
M	CATALOGO_BE/Models/Genre.cs
M	CATALOGO_BE/Models/Publication.cs
M	CATALOGO_BE/Models/PublicationChangeRequest.cs
M	CATALOGO_BE/Models/PublicationType.cs
M	CATALOGO_BE/Models/SubscriptionPlan.cs
M	CATALOGO_BE/Models/publisher.cs
M	CATALOGO_BE/Program.cs
M	CATALOGO_BE/Repositories/AuthorRepository.cs
M	CATALOGO_BE/Repositories/GenreRepository.cs
M	CATALOGO_BE/Repositories/IPublicationRepository.cs
M	CATALOGO_BE/Repositories/PublicationRepository.cs
M	CATALOGO_BE/Repositories/PublicationTypeRepository.cs
M	CATALOGO_BE/Repositories/PublisherRepository.cs
M	CATALOGO_BE/Repositories/SubscriptionPlanRepository.cs
M	CATALOGO_BE/Services/AuthorService.cs
M	CATALOGO_BE/Services/CatalogService.cs
M	CATALOGO_BE/Services/GenreService.cs
M	CATALOGO_BE/Services/PublicationService.cs
M	CATALOGO_BE/Services/PublicationTypeService.cs
M	CATALOGO_BE/Services/PublisherService.cs
M	CATALOGO_BE/Services/SubscriptionPlanService.cs

commit 8649a594c029079329e70dad862aa9e525e72d6e	refs/remotes/origin/1241146
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Mon Oct 26 21:27:14 2026 +0000

    fiz as alterações necessárias para a implementação da mongoDB no projeto(dei o commit mal na primeira vez)

M	CATALOGO_BE/CATALOGO_BE.csproj
M	CATALOGO_BE/Controllers/AuthorsController.cs
M	CATALOGO_BE/Controllers/CatalogController.cs
M	CATALOGO_BE/Controllers/GenresController.cs
M	CATALOGO_BE/Controllers/PublicationTypesController.cs
M	CATALOGO_BE/Controllers/PublicationsController.cs
M	CATALOGO_BE/Controllers/PublishersController.cs
M	CATALOGO_BE/Controllers/SubscriptionPlansController.cs
M	CATALOGO_BE/Models/Author.cs
M	CATALOGO_BE/Models/DTO/Author2detail_dto.cs
M	CATALOGO_BE/Models/DTO/Author2listing_dto.cs
M	CATALOGO_BE/Models/DTO/Catalog2detail_dto.cs
M	CATALOGO_BE/Models/DTO/Catalog2listing_dto.cs
M	CATALOGO_BE/Models/DTO/Genre2detail_dto.cs
M	CATALOGO_BE/Models/DTO/Genre2listing_dto.cs
M	CATALOGO_BE/Models/DTO/PendingTasks_dto.cs
M	CATALOGO_BE/Models/DTO/Publication2create_dto.cs
M	CATALOGO_BE/Models/DTO/Publication2detail_dto.cs
M	CATALOGO_BE/Models/DTO/Publication2listing_dto.cs
M	CATALOGO_BE/Models/DTO/Publication2update_dto.cs
M	CATALOGO_BE/Models/DTO/PublicationChangeRequest2detail_dto.cs
M	CATALOGO_BE/Models/DTO/PublicationType2detail_dto.cs
M	CATALOGO_BE/Models/DTO/PublicationType2listing_dto.cs
M	CATALOGO_BE/Models/DTO/Publisher2detail_dto.cs
M	CATALOGO_BE/Models/DTO/Publisher2listing_dto.cs
M	CATALOGO_BE/Models/DTO/SubscriptionPlan2create_dto.cs
M	CATALOGO_BE/Models/DTO/SubscriptionPlan2detail_dto.cs
M	CATALOGO_BE/Models/DTO/SubscriptionPlan2listing_dto.cs
M	CATALOGO_BE/Models/DTO/SubscriptionPlan2public_dto.cs
M	CATALOGO_BE/Models/DTO/SubscriptionPlan2update_dto.cs
A	CATALOGO_BE/Models/Database.cs
M	CATALOGO_BE/Models/Genre.cs
M	CATALOGO_BE/Models/Publication.cs
M	CATALOGO_BE/Models/PublicationChangeRequest.cs
M	CATALOGO_BE/Models/PublicationType.cs
M	CATALOGO_BE/Models/SubscriptionPlan.cs
M	CATALOGO_BE/Models/publisher.cs
M	CATALOGO_BE/Program.cs
M	CATALOGO_BE/Repositories/AuthorRepository.cs
M	CATALOGO_BE/Repositories/GenreRepository.cs
M	CATALOGO_BE/Repositories/IPublicationRepository.cs
M	CATALOGO_BE/Repositories/PublicationRepository.cs
M	CATALOGO_BE/Repositories/PublicationTypeRepository.cs
M	CATALOGO_BE/Repositories/PublisherRepository.cs
M	CATALOGO_BE/Repositories/SubscriptionPlanRepository.cs
M	CATALOGO_BE/Services/AuthorService.cs
M	CATALOGO_BE/Services/CatalogService.cs
M	CATALOGO_BE/Services/GenreService.cs
M	CATALOGO_BE/Services/PublicationService.cs
M	CATALOGO_BE/Services/PublicationTypeService.cs
M	CATALOGO_BE/Services/PublisherService.cs
M	CATALOGO_BE/Services/SubscriptionPlanService.cs

commit 069be77dc8a42cdfea9a954b29e50d37d5cceb70	refs/remotes/origin/1241146
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Mon Oct 26 21:21:52 2026 +0000

    Fiz as alterações necessárias para a integração da mongoDB no projeto.

D	CATALOGO_BE/Models/CatalogContext.cs
</pre>

</details>

#### 1241854@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /LEITURA_BE/controllers/library.controller.js        |    8 ++
 /LEITURA_BE/models/DTO/libraryItem.dto.js            |   13 ++++
 /LEITURA_BE/repositories/libraryItem.repository.js   |   13 ++++
 /LEITURA_BE/repositories/shelf.repository.js         |    5 +
 /LEITURA_BE/repositories/subscription.repository.js  |   16 +++++
 /LEITURA_BE/routes/library.routes.js                 |   18 +++++
 /LEITURA_BE/services/library.service.js              |   59 +++++++++++++++++++
 LEITURA_BE/app.js                                    |    2 
 LEITURA_BE/controllers/library.controller.js         |    4 +
 LEITURA_BE/repositories/libraryItem.repository.js    |    4 +
 LEITURA_BE/routes/library.routes.js                  |   12 +++
 LEITURA_BE/services/library.service.js               |   18 +++++
 b/CATALOGO_BE/postman/US009.postman_collection.json  |    3 
 b/LEITURA_BE/.env.example                            |    1 
 b/LEITURA_BE/app.js                                  |    2 
 b/LEITURA_BE/controllers/library.controller.js       |    5 +
 b/LEITURA_BE/controllers/subscription.controller.js  |    9 ++
 b/LEITURA_BE/models/DTO/libraryItem.dto.js           |    1 
 b/LEITURA_BE/models/DTO/subscription.dto.js          |   13 ++++
 b/LEITURA_BE/models/bookmark.js                      |   15 ++++
 b/LEITURA_BE/models/libraryItem.js                   |   31 +++++++++
 b/LEITURA_BE/models/reader.js                        |   10 +++
 b/LEITURA_BE/models/shelf.js                         |   13 ++++
 b/LEITURA_BE/models/subscription.js                  |   34 ++++++++++
 b/LEITURA_BE/postman/US024.postman_collection.json   |    2 
 b/LEITURA_BE/postman/US025.postman_collection.json   |    4 !
 b/LEITURA_BE/postman/US026.postman_collection.json   |    1 
 b/LEITURA_BE/postman/US027.postman_collection.json   |    1 
 b/LEITURA_BE/postman/US028.postman_collection.json   |    1 
 b/LEITURA_BE/postman/US032.postman_collection.json   |    1 
 b/LEITURA_BE/postman/US033.postman_collection.json   |    1 
 b/LEITURA_BE/postman/US034.postman_collection.json   |    1 
 b/LEITURA_BE/repositories/bookmark.repository.js     |    6 +
 b/LEITURA_BE/repositories/highlight.repository.js    |    5 +
 b/LEITURA_BE/repositories/libraryItem.repository.js  |    4 +
 b/LEITURA_BE/repositories/reader.repository.js       |    5 +
 b/LEITURA_BE/repositories/shelf.repository.js        |    5 +
 b/LEITURA_BE/repositories/subscription.repository.js |   11 +++
 b/LEITURA_BE/routes/library.routes.js                |   10 +++
 b/LEITURA_BE/routes/subscription.routes.js           |   29 +++++++++
 b/LEITURA_BE/services/clients/catalogo.WebService.js |   32 ++++++++++
 b/LEITURA_BE/services/library.service.js             |   17 +++++
 b/LEITURA_BE/services/subscription.service.js        |   34 ++++++++++
 43 files changed, 463 insertions(+), 16 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit 5c212eb95b2b63117c90581784d4d885359da657	refs/remotes/origin/Luana (origin/Luana)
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

commit c830d5b1a81f4f229cbad9c60ea51eab29aa3cd0	refs/remotes/origin/1241146
Author: luanaalmeida00 <1241854@isep.ipp.pt>
Date:   Sat Oct 31 15:27:35 2026 +0000

    fiz a US025 (remover publicação da biblioteca pessoal). o DELETE elimina os marcadores, destaques e notas da publicação e retira-a de todas as estantes do leitor; criei um modelo de marcador mínimo para a US028 reutilizar #48

M	LEITURA_BE/controllers/library.controller.js
A	LEITURA_BE/models/bookmark.js
A	LEITURA_BE/repositories/bookmark.repository.js
M	LEITURA_BE/repositories/highlight.repository.js
M	LEITURA_BE/repositories/libraryItem.repository.js
M	LEITURA_BE/repositories/shelf.repository.js
M	LEITURA_BE/routes/library.routes.js
M	LEITURA_BE/services/library.service.js

commit f8f339fc99c0256d311413c7f93f50c4bb8f82e1	refs/remotes/origin/1241146
Author: luanaalmeida00 <1241854@isep.ipp.pt>
Date:   Fri Oct 30 13:03:07 2026 +0000

    fiz a US024 (listar a biblioteca pessoal). o GET devolve título, capa, tipo e progresso de leitura de cada publicação, com filtro opcional por estado de leitura e/ou por estante; criei um modelo de estante mínimo para a US026 reutilizar #47

M	LEITURA_BE/controllers/library.controller.js
M	LEITURA_BE/models/DTO/libraryItem.dto.js
A	LEITURA_BE/models/shelf.js
M	LEITURA_BE/repositories/libraryItem.repository.js
A	LEITURA_BE/repositories/shelf.repository.js
M	LEITURA_BE/routes/library.routes.js
M	LEITURA_BE/services/library.service.js

commit 4d77d1a6e83251776f8b4fc24c3d601b1e2644c2	refs/remotes/origin/1241146
Author: luanaalmeida00 <1241854@isep.ipp.pt>
Date:   Thu Oct 29 21:26:21 2026 +0000

    fiz a US023 (adicionar publicacao à biblioteca pessoal). o POST valida a subscrição ativa, o estado PUBLICADA, o tipo incluído no plano, o limite do plano e se a publicação já está na biblioteca; os dados da publicação vêm do CATALOGO_BE por HTTP e o progresso fica POR LER #46

M	LEITURA_BE/.env.example
M	LEITURA_BE/app.js
A	LEITURA_BE/controllers/library.controller.js
A	LEITURA_BE/models/DTO/libraryItem.dto.js
A	LEITURA_BE/models/libraryItem.js
A	LEITURA_BE/repositories/libraryItem.repository.js
M	LEITURA_BE/repositories/subscription.repository.js
A	LEITURA_BE/routes/library.routes.js
A	LEITURA_BE/services/clients/catalogo.WebService.js
A	LEITURA_BE/services/library.service.js

commit 2d8e4e823f4fe1d7903305d7bdd625adeca02b98	refs/remotes/origin/1241146
Author: luanaalmeida00 <1241854@isep.ipp.pt>
Date:   Wed Oct 28 17:46:32 2026 +0000

    fiz a US022 (consultar historico e cancelar subscricoes). o GET lista o histórico do leitor; o PUT cancela um pedido PENDENTE ou a subscrição ATIVA; o estado "expirada" é calculado a partir da data de fim (logo, não é guardado na BD por enquanto) #45

M	LEITURA_BE/app.js
A	LEITURA_BE/controllers/subscription.controller.js
A	LEITURA_BE/models/DTO/subscription.dto.js
A	LEITURA_BE/models/reader.js
A	LEITURA_BE/models/subscription.js
A	LEITURA_BE/repositories/reader.repository.js
A	LEITURA_BE/repositories/subscription.repository.js
A	LEITURA_BE/routes/subscription.routes.js
A	LEITURA_BE/services/subscription.service.js
</pre>

</details>

