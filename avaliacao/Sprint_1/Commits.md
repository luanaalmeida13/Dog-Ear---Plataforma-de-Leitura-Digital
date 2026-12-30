# Commits by author
#### 1241038@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /CATALOGO_BE/Models/DTO/Publication2listing_dto.cs  |    8 
 /CATALOGO_BE/Repositories/PublicationRepository.cs  |   65 +
 CATALOGO_BE/CATALOGO_BE.http                        |  867 +++++++++++++++++++!
 CATALOGO_BE/Controllers/PublicationsController.cs   |  100 ++
 CATALOGO_BE/Models/CatalogContext.cs                |   20 
 CATALOGO_BE/Models/Publication.cs                   |   27 
 CATALOGO_BE/Repositories/PublicationRepository.cs   |   18 
 CATALOGO_BE/Repositories/PublicationsRepository.cs  |   32 
 CATALOGO_BE/Services/PublicationService.cs          |  351 +++++++!
 b/CATALOGO_BE/CATALOGO_BE.http                      |  303 ++++++
 b/CATALOGO_BE/Controllers/PublicationsController.cs |   27 
 b/CATALOGO_BE/Models/CatalogContext.cs              |    4 
 b/CATALOGO_BE/Models/DTO/Publication2create_dto.cs  |   19 
 b/CATALOGO_BE/Models/DTO/Publication2detail_dto.cs  |   24 
 b/CATALOGO_BE/Models/DTO/Publication2listing_dto.cs |    2 
 b/CATALOGO_BE/Models/DTO/Publication2update_dto.cs  |   20 
 b/CATALOGO_BE/Models/Publication.cs                 |    2 
 b/CATALOGO_BE/Models/PublicationChangeRequest.cs    |    1 
 b/CATALOGO_BE/Program.cs                            |    8 
 b/CATALOGO_BE/Repositories/AuthorRepository.cs      |    7 
 b/CATALOGO_BE/Repositories/GenreRepository.cs       |   11 
 b/CATALOGO_BE/Repositories/PublicationRepository.cs |    1 
 b/CATALOGO_BE/Services/PublicationService.cs        |  102 ++
 b/CATALOGO_BE/Utils/ForbiddenException.cs           |    7 
 b/CATALOGO_BE/Utils/IssnValidator.cs                |   28 
 25 files changed, 1962 insertions(+), 41 deletions(-), 51 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit fb73fe7e218b83d492e9954fba32f402bfc277f1	refs/remotes/origin/1241038_branch (origin/1241038_branch)
Author: 1241038-CT <1241038@isep.ipp.pt>
Date:   Sun Oct 11 12:04:19 2026 +0100

    Implementação US012 (+ pequena correção US014)
    
    US012: corrigir e voltar a submeter uma publicação REJEITADA
    - Models/DTO: novo Publication2update_dto (mesmos campos da submissão, incluindo PublisherId)
    - Utils: nova ForbiddenException (como no heroes.net)
    - Services/PublicationService: novo ResubmitPublication. Só aceita publicações Rejected da própria editora, repete as validações da US010 e volta a pôr Status = Submitted, com nova SubmissionDate e RejectionReason = null
    - Services/PublicationService: ValidateIsbn e ValidateIssn recebem um publicationId opcional para não contar a própria publicação como duplicada (a US010 não muda)
    - Controllers: PUT api/Publications/{id}/resubmit (200/400/403/404/409)
    - Pedidos de teste: US012_pedidos.http
    
    Correção (US014, retirar publicação):
    - Services/PublicationService: _repository passa a ser inicializado no construtor (evitava NullReferenceException e erro 500)
    - Repositories/PublicationRepository: GetByIdAsync usa FindAsync((long)id), porque a chave é long

M	CATALOGO_BE/CATALOGO_BE.http
M	CATALOGO_BE/Controllers/PublicationsController.cs
A	CATALOGO_BE/Models/DTO/Publication2update_dto.cs
M	CATALOGO_BE/Repositories/PublicationRepository.cs
M	CATALOGO_BE/Services/PublicationService.cs
A	CATALOGO_BE/Utils/ForbiddenException.cs

commit 12bf4b7557847d7e064ba85f6ab489f4e4a121d3	refs/remotes/origin/1241038_branch
Author: 1241038-CT <1241038@isep.ipp.pt>
Date:   Fri Oct 9 22:43:24 2026 +0100

    Implementação US011 (+correções minor)
    
    US011: listar as publicações da editora, filtrando por estado
    
    A editora pode listar as suas publicações, opcionalmente filtradas por estado,
    e ver o motivo de rejeição quando aplicável.
    
    Novos endpoints:
    - GET api/Publications/publisher/{publisherId}
    - GET api/Publications/publisher/{publisherId}/status/{status}
      (200 lista ordenada da submissão mais recente para a mais antiga;
       404 editora inexistente; 400 estado inválido)
    
    Alterações:
    - Models/Publication.cs: novo campo string? RejectionReason (a preencher pela US016)
    - Models/DTO/Publication2listing_dto.cs: novos campos SubmissionDate e RejectionReason
    - Repositories/PublicationRepository.cs: GetPublicationsByPublisher e
      GetPublicationsByPublisherAndStatus
    - Services/PublicationService.cs: GetPublicationsByPublisher,
      GetPublicationsByPublisherAndStatus e ParseStatus (só aceita o nome exato do
      estado, sem distinguir maiúsculas; recusa números e combinações);
      PublicationListItem preenche SubmissionDate e RejectionReason (só se Rejected)
    - Controllers/PublicationsController.cs: os dois endpoints GET acima
    
    Correção (US004/US005, planos de subscrição):
    - Models/CatalogContext.cs: adicionado DbSet<SubscriptionPlan> SubscriptionPlans,
      que faltava e impedia a compilação (5 erros CS1061 no SubscriptionPlanRepository),
      e a relação muitos-para-muitos SubscriptionPlan-PublicationType
    
    O GET api/Publications passa também a devolver SubmissionDate e RejectionReason

M	CATALOGO_BE/CATALOGO_BE.http
M	CATALOGO_BE/Controllers/PublicationsController.cs
M	CATALOGO_BE/Models/CatalogContext.cs
M	CATALOGO_BE/Models/DTO/Publication2listing_dto.cs
M	CATALOGO_BE/Models/Publication.cs
M	CATALOGO_BE/Repositories/PublicationRepository.cs
M	CATALOGO_BE/Services/PublicationService.cs

commit cef6a417309325488fa30b850306971c1fcd71bf	refs/remotes/origin/1241038_branch
Author: 1241038-CT <1241038@isep.ipp.pt>
Date:   Fri Oct 9 21:14:54 2026 +0100

    Update CATALOGO_BE.http

M	CATALOGO_BE/CATALOGO_BE.http

commit 0a3c0cc5ca251619ba45ca50c944a1157f1a3b4b	refs/remotes/origin/1241038_branch
Author: 1241038-CT <1241038@isep.ipp.pt>
Date:   Fri Oct 9 21:04:41 2026 +0100

    Implementação US010
    
    US010: submissão de publicações pela editora
    
    Adiciona o endpoint POST api/Publications, que regista uma publicação no estado SUBMETIDA (Submitted) depois de validar:
    - editora existente; autores (um ou mais) existentes;
    - tipo de publicação existente e ativo; géneros (um ou mais) existentes e ativos;
    - formato do ficheiro compatível com os formatos aceites pelo tipo;
    - ISBN opcional, válido e único; nas periódicas, ISSN válido + número, com a combinação única;
    - idioma (ISO 639-1), capa (URL), data de edição e extensão positiva.
    
    Alterações:
    - Models: Publication reescrita no estilo heroes.net (PublicationId long, enum PublicationStatus, relações com Publisher, PublicationType, Authors e Genres); PublicationChangeRequest.PublicationId passa a long
    - CatalogContext: relações muitos-para-um e muitos-para-muitos e índices únicos (Isbn; Issn + IssueNumber)
    - DTOs: Publication2create_dto, Publication2detail_dto, Publication2listing_dto
    - Utils: IssnValidator
    - Repositories: novo PublicationRepository (substitui PublicationsRepository); GetAuthorsByIds e GetGenresByIds; GenreHasPublications implementado (fecha o TODO da US003)
    - Services: novo PublicationService (substitui PublicationsService), com a lógica da US010 e o método da US013 adaptado
    - Controllers: PublicationsController com GET, GET {id}, POST e tratamento de erros (400/404/409), mantendo a rota da US013
    - Program.cs: removido o registo SQL Server sem connection string, que fazia todos os endpoints devolverem 500; fica a base InMemory
    - CATALOGO_BE.http: pedidos de teste da US010

M	CATALOGO_BE/CATALOGO_BE.http
M	CATALOGO_BE/Controllers/PublicationsController.cs
M	CATALOGO_BE/Models/CatalogContext.cs
A	CATALOGO_BE/Models/DTO/Publication2create_dto.cs
A	CATALOGO_BE/Models/DTO/Publication2detail_dto.cs
A	CATALOGO_BE/Models/DTO/Publication2listing_dto.cs
M	CATALOGO_BE/Models/Publication.cs
M	CATALOGO_BE/Models/PublicationChangeRequest.cs
M	CATALOGO_BE/Program.cs
M	CATALOGO_BE/Repositories/AuthorRepository.cs
M	CATALOGO_BE/Repositories/GenreRepository.cs
A	CATALOGO_BE/Repositories/PublicationRepository.cs
D	CATALOGO_BE/Repositories/PublicationsRepository.cs
M	CATALOGO_BE/Services/PublicationService.cs
A	CATALOGO_BE/Utils/IssnValidator.cs
</pre>

</details>

#### 1241072@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 CATALOGO_BE/CATALOGO_BE.http                                    |  215 +++++++
 CATALOGO_BE/Repositories/PublicationRepository.cs               |   24 
 b/CATALOGO_BE/CATALOGO_BE.http                                  |  292 ++++++++++
 b/CATALOGO_BE/Controllers/CatalogController.cs                  |   51 +
 b/CATALOGO_BE/Controllers/PublicationsController.cs             |   76 ++
 b/CATALOGO_BE/Models/DTO/Catalog2detail_dto.cs                  |   22 
 b/CATALOGO_BE/Models/DTO/Catalog2listing_dto.cs                 |   11 
 b/CATALOGO_BE/Models/DTO/CatalogPage_dto.cs                     |   11 
 b/CATALOGO_BE/Models/DTO/CatalogSearch_dto.cs                   |   13 
 b/CATALOGO_BE/Models/DTO/Publication2approve_dto.cs             |    7 
 b/CATALOGO_BE/Models/DTO/Publication2detail_dto.cs              |    3 
 b/CATALOGO_BE/Models/DTO/Publication2reject_dto.cs              |    7 
 b/CATALOGO_BE/Models/DTO/PublicationChangeRequest2detail_dto.cs |   14 
 b/CATALOGO_BE/Models/Publication.cs                             |    2 
 b/CATALOGO_BE/Models/PublicationChangeRequest.cs                |    3 
 b/CATALOGO_BE/Repositories/PublicationRepository.cs             |   33 +
 b/CATALOGO_BE/Services/CatalogService.cs                        |  104 +++
 b/CATALOGO_BE/Services/PublicationService.cs                    |  108 +++
 18 files changed, 994 insertions(+), 2 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit baabb52769012e02db583a4d84ed44fea5d68e31	refs/remotes/origin/Ines (origin/Ines)
Author: inesinhaAF <1241072@isep.ipp.pt>
Date:   Sat Oct 10 16:03:04 2026 +0100

    Desenvolvi o US017, utilizador sem login consegue pesquisar...

M	CATALOGO_BE/CATALOGO_BE.http
A	CATALOGO_BE/Controllers/CatalogController.cs
A	CATALOGO_BE/Models/DTO/Catalog2detail_dto.cs
A	CATALOGO_BE/Models/DTO/Catalog2listing_dto.cs
A	CATALOGO_BE/Models/DTO/CatalogPage_dto.cs
A	CATALOGO_BE/Models/DTO/CatalogSearch_dto.cs
M	CATALOGO_BE/Repositories/PublicationRepository.cs
A	CATALOGO_BE/Services/CatalogService.cs

commit 1fe9c8cbfa5d3a53d8cfc6a6bd118afd6cbccad1	refs/remotes/origin/Ines
Author: inesinhaAF <1241072@isep.ipp.pt>
Date:   Sat Oct 10 15:52:07 2026 +0100

    Desenvolvi o US016. O curador já consegue aprovar ou rejeitar as publicações submetidas.

M	CATALOGO_BE/CATALOGO_BE.http
M	CATALOGO_BE/Controllers/PublicationsController.cs
A	CATALOGO_BE/Models/DTO/Publication2approve_dto.cs
M	CATALOGO_BE/Models/DTO/Publication2detail_dto.cs
A	CATALOGO_BE/Models/DTO/Publication2reject_dto.cs
A	CATALOGO_BE/Models/DTO/PublicationChangeRequest2detail_dto.cs
M	CATALOGO_BE/Models/Publication.cs
M	CATALOGO_BE/Models/PublicationChangeRequest.cs
M	CATALOGO_BE/Repositories/PublicationRepository.cs
M	CATALOGO_BE/Services/PublicationService.cs
</pre>

</details>

#### 1241146@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /CATALOGO_BE/Controllers/PublicationsController.cs   |   25 +++++++++++
 /CATALOGO_BE/Repositories/IPublicationRepository.cs  |    6 ++
 /CATALOGO_BE/Services/PublicationService.cs          |   43 +++++++++++++++++++
 CATALOGO_BE/Controllers/PublicationsController.cs    |    8 +++
 CATALOGO_BE/Repositories/PublicationRepository.cs    |   11 ++++
 CATALOGO_BE/Services/PublicationService.cs           |   22 +++++++!!
 b/CATALOGO_BE/Controllers/PublicationsController.cs  |    9 +++
 b/CATALOGO_BE/Models/DTO/PendingTasks_dto.cs         |   25 +++++++++++
 b/CATALOGO_BE/Program.cs                             |   14 +++++!
 b/CATALOGO_BE/Repositories/IPublicationRepository.cs |    5 +!
 b/CATALOGO_BE/Repositories/PublicationRepository.cs  |   18 +++++++
 b/CATALOGO_BE/Repositories/PublicationsRepository.cs |   32 ++++++++++++++
 b/CATALOGO_BE/Services/PublicationService.cs         |   33 ++++++++++++++
 b/CATALOGO_BE/Utils/NotFoundException.cs             |   10 ++++
 b/CATALOGO_BE/models/CatalogContext.cs               |    9 +++
 b/CATALOGO_BE/models/DTO/PublicationUpdate_dto.cs    |    7 +++
 b/CATALOGO_BE/models/Publication.cs                  |   12 +++++
 b/CATALOGO_BE/models/PublicationChangeRequest.cs     |   12 +++++
 18 files changed, 290 insertions(+), 11 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit 96e9782bbab332b9ee4a7f98997d295d5c4b9548	refs/remotes/origin/1241146
Author: joaolopes1146 <1241146@isep.ipp.pt>
Date:   Sun Oct 11 12:09:26 2026 +0100

    US016

M	CATALOGO_BE/Controllers/PublicationsController.cs
A	CATALOGO_BE/Models/DTO/PendingTasks_dto.cs
M	CATALOGO_BE/Repositories/IPublicationRepository.cs
M	CATALOGO_BE/Repositories/PublicationRepository.cs
M	CATALOGO_BE/Services/PublicationService.cs

commit 1a6ca646ded281f469dc745d678014a543a6d1d0	refs/remotes/origin/1241146
Author: joaolopes1146 <1241146@isep.ipp.pt>
Date:   Sun Oct 11 10:36:31 2026 +0100

    US014 finalizado

M	CATALOGO_BE/Controllers/PublicationsController.cs
A	CATALOGO_BE/Repositories/IPublicationRepository.cs
M	CATALOGO_BE/Repositories/PublicationRepository.cs
M	CATALOGO_BE/Services/PublicationService.cs

commit 7e569a4aa27b31553c36377f5a7b2b40c39866f3	refs/remotes/origin/1241038_branch
Author: joaolopes1146 <1241146@isep.ipp.pt>
Date:   Fri Oct 9 13:00:40 2026 +0100

    Desenvolvimento do US013

A	CATALOGO_BE/Controllers/PublicationsController.cs
M	CATALOGO_BE/Program.cs
A	CATALOGO_BE/Repositories/PublicationsRepository.cs
A	CATALOGO_BE/Services/PublicationService.cs
A	CATALOGO_BE/Utils/NotFoundException.cs
M	CATALOGO_BE/models/CatalogContext.cs
A	CATALOGO_BE/models/DTO/PublicationUpdate_dto.cs
A	CATALOGO_BE/models/Publication.cs
A	CATALOGO_BE/models/PublicationChangeRequest.cs
</pre>

</details>

#### 1241173@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /CATALOGO_BE/CATALOGO_BE.csproj                     |   23 
 /CATALOGO_BE/CATALOGO_BE.http                       |    6 
 /CATALOGO_BE/Program.cs                             |   23 
 CATALOGO_BE/CATALOGO_BE.http                        |   93 +++
 b/.gitignore                                        |  484 ++++++++++++++++++++
 b/CATALOGO_BE/CATALOGO_BE.csproj                    |    1 
 b/CATALOGO_BE/CATALOGO_BE.http                      |   25 +
 b/CATALOGO_BE/Controllers/AuthorsController.cs      |   76 +++
 b/CATALOGO_BE/Controllers/IsbnController.cs         |   47 +
 b/CATALOGO_BE/Controllers/PublishersController.cs   |   62 ++
 b/CATALOGO_BE/Models/Author.cs                      |    7 
 b/CATALOGO_BE/Models/CatalogContext.cs              |    2 
 b/CATALOGO_BE/Models/DTO/Author2create_dto.cs       |    6 
 b/CATALOGO_BE/Models/DTO/Author2detail_dto.cs       |    7 
 b/CATALOGO_BE/Models/DTO/Author2listing_dto.cs      |    7 
 b/CATALOGO_BE/Models/DTO/IsbnMetadata_dto.cs        |   10 
 b/CATALOGO_BE/Models/DTO/Publisher2create_dto.cs    |    9 
 b/CATALOGO_BE/Models/DTO/Publisher2detail_dto.cs    |    1 
 b/CATALOGO_BE/Models/IsbnMetadata.cs                |   11 
 b/CATALOGO_BE/Program.cs                            |    8 
 b/CATALOGO_BE/Properties/launchSettings.json        |   23 
 b/CATALOGO_BE/Repositories/AuthorRepository.cs      |   56 ++
 b/CATALOGO_BE/Repositories/OpenLibraryRepository.cs |   65 ++
 b/CATALOGO_BE/Repositories/PublisherRepository.cs   |   56 ++
 b/CATALOGO_BE/Services/AuthorService.cs             |   95 +++
 b/CATALOGO_BE/Services/IsbnService.cs               |   77 +++
 b/CATALOGO_BE/Services/PublisherService.cs          |  116 ++++
 b/CATALOGO_BE/Utils/BadGatewayException.cs          |    7 
 b/CATALOGO_BE/Utils/BadRequestException.cs          |    7 
 b/CATALOGO_BE/Utils/ConflictException.cs            |    7 
 b/CATALOGO_BE/Utils/IsbnValidator.cs                |   49 ++
 b/CATALOGO_BE/Utils/NipcValidator.cs                |   20 
 b/CATALOGO_BE/Utils/ServiceUnavailableException.cs  |    7 
 b/CATALOGO_BE/appsettings.Development.json          |    8 
 b/CATALOGO_BE/appsettings.json                      |    9 
 b/CATALOGO_BE/models/CatalogContext.cs              |   14 
 b/CATALOGO_BE/models/DTO/Publisher2detail_dto.cs    |    9 
 b/CATALOGO_BE/models/DTO/Publisher2listing_dto.cs   |    7 
 b/CATALOGO_BE/models/publisher.cs                   |   10 
 b/README.md                                         |   16 
 40 files changed, 1566 insertions(+)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit 34fd67d11cb7d57c852f3ae523852480ff1451aa	refs/remotes/origin/1241038_branch
Author: 1241173 <1241173@isep.ipp.pt>
Date:   Fri Oct 9 16:59:22 2026 +0100

    feat(publicacoes): US009 obter metadados pelo ISBN na Open Library

M	CATALOGO_BE/CATALOGO_BE.http
A	CATALOGO_BE/Controllers/IsbnController.cs
A	CATALOGO_BE/Models/DTO/IsbnMetadata_dto.cs
A	CATALOGO_BE/Models/IsbnMetadata.cs
M	CATALOGO_BE/Program.cs
A	CATALOGO_BE/Repositories/OpenLibraryRepository.cs
A	CATALOGO_BE/Services/IsbnService.cs
A	CATALOGO_BE/Utils/BadGatewayException.cs
A	CATALOGO_BE/Utils/IsbnValidator.cs
A	CATALOGO_BE/Utils/ServiceUnavailableException.cs

commit 6f9c5ed8fc9b01515439b4331b1a922264f3b206	refs/remotes/origin/1241038_branch
Author: 1241173 <1241173@isep.ipp.pt>
Date:   Fri Oct 9 16:43:25 2026 +0100

    feat(autores): US008 pesquisar e registar autores

M	CATALOGO_BE/CATALOGO_BE.csproj
M	CATALOGO_BE/CATALOGO_BE.http
A	CATALOGO_BE/Controllers/AuthorsController.cs
A	CATALOGO_BE/Models/Author.cs
M	CATALOGO_BE/Models/CatalogContext.cs
A	CATALOGO_BE/Models/DTO/Author2create_dto.cs
A	CATALOGO_BE/Models/DTO/Author2detail_dto.cs
A	CATALOGO_BE/Models/DTO/Author2listing_dto.cs
A	CATALOGO_BE/Repositories/AuthorRepository.cs
A	CATALOGO_BE/Services/AuthorService.cs

commit f947853cd81a8277e50654d87b647cbda2d74757	refs/remotes/origin/1241038_branch
Author: 1241173 <1241173@isep.ipp.pt>
Date:   Fri Oct 9 16:24:08 2026 +0100

    feat(editora): US007 registar editora

M	CATALOGO_BE/CATALOGO_BE.http
A	CATALOGO_BE/Controllers/PublishersController.cs
A	CATALOGO_BE/Models/DTO/Publisher2create_dto.cs
M	CATALOGO_BE/Models/DTO/Publisher2detail_dto.cs
A	CATALOGO_BE/Repositories/PublisherRepository.cs
A	CATALOGO_BE/Services/PublisherService.cs

commit 9f79b0fd574761112e8f46c1a42b1f9fa657a2e6	refs/remotes/origin/1241038_branch
Author: 1241173 <1241173@isep.ipp.pt>
Date:   Thu Oct 8 11:49:19 2026 +0100

    feat(editora): adiciona modelo Publisher, DTOs, exceções e validador de NIPC

A	CATALOGO_BE/Utils/BadRequestException.cs
A	CATALOGO_BE/Utils/ConflictException.cs
A	CATALOGO_BE/Utils/NipcValidator.cs
A	CATALOGO_BE/models/CatalogContext.cs
A	CATALOGO_BE/models/DTO/Publisher2detail_dto.cs
A	CATALOGO_BE/models/DTO/Publisher2listing_dto.cs
A	CATALOGO_BE/models/publisher.cs

commit aee86b1569d10b19f3ce76718575dee80dbc16a8	refs/remotes/origin/1241038_branch
Author: 1241173 <1241173@isep.ipp.pt>
Date:   Thu Oct 8 11:37:15 2026 +0100

    chore: estrutura CATALOGO_BE (ASP.NET Web API, net9.0)

A	.gitignore
A	CATALOGO_BE/CATALOGO_BE.csproj
A	CATALOGO_BE/CATALOGO_BE.http
A	CATALOGO_BE/Program.cs
A	CATALOGO_BE/Properties/launchSettings.json
A	CATALOGO_BE/appsettings.Development.json
A	CATALOGO_BE/appsettings.json

commit 3918d049cd553a77231d0bb35aa79c78439d8a98	refs/remotes/origin/1241038_branch
Author: 1241173 <1241173@isep.ipp.pt>
Date:   Thu Oct 8 11:01:41 2026 +0100

    docs: adicionar README inicial

A	README.md
</pre>

</details>

#### 1241734@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /CATALOGO_BE/Controllers/PublicationTypesController.cs       |   62 ++++
 /CATALOGO_BE/Repositories/PublicationTypeRepository.cs       |   55 ++++
 /CATALOGO_BE/Services/PublicationTypeService.cs              |  132 ++++++++++
 CATALOGO_BE/CATALOGO_BE.http                                 |   48 +++
 CatalogContext.cs                                            |    2 
 b/CATALOGO_BE/CATALOGO_BE.http                               |   36 ++
 b/CATALOGO_BE/Controllers/GenresController.cs                |  119 +++++++++
 b/CATALOGO_BE/Controllers/PublicationTypesController.cs      |   38 +++
 b/CATALOGO_BE/Models/CatalogContext.cs                       |    2 
 b/CATALOGO_BE/Models/DTO/Genre2create_dto.cs                 |    6 
 b/CATALOGO_BE/Models/DTO/Genre2detail_dto.cs                 |    8 
 b/CATALOGO_BE/Models/DTO/Genre2listing_dto.cs                |    8 
 b/CATALOGO_BE/Models/DTO/Genre2updateStatus_dto.cs           |    6 
 b/CATALOGO_BE/Models/DTO/Genre2update_dto.cs                 |    6 
 b/CATALOGO_BE/Models/DTO/PublicationType2create_dto.cs       |    9 
 b/CATALOGO_BE/Models/DTO/PublicationType2detail_dto.cs       |   11 
 b/CATALOGO_BE/Models/DTO/PublicationType2listing_dto.cs      |    8 
 b/CATALOGO_BE/Models/DTO/PublicationType2updateStatus_dto.cs |    6 
 b/CATALOGO_BE/Models/DTO/PublicationType2update_dto.cs       |   10 
 b/CATALOGO_BE/Models/Genre.cs                                |    8 
 b/CATALOGO_BE/Models/PublicationType.cs                      |   17 +
 b/CATALOGO_BE/Program.cs                                     |    8 
 b/CATALOGO_BE/Repositories/GenreRepository.cs                |   76 ++++++
 b/CATALOGO_BE/Repositories/PublicationTypeRepository.cs      |    7 
 b/CATALOGO_BE/Services/GenreService.cs                       |  137 +++++++++++
 b/CATALOGO_BE/Services/PublicationTypeService.cs             |   49 +++
 b/CATALOGO_BE/Utils/NotFoundException.cs                     |    7 
 b/CATALOGO_BE/global.json                                    |    6 
 28 files changed, 886 insertions(+), 1 modification(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit a9b3a787cde32411081cc74e57adfd6a2fa66f8d	refs/remotes/origin/US003 (origin/US003)
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Fri Oct 9 11:39:33 2026 +0100

    feat(generos): US003 registar, alterar e eliminar géneros
    
    - Modelo Genre (designação única, ativo) e DTOs create/update/updateStatus/
      detail/listing
    - GenreRepository, GenreService e GenresController:
      POST, PUT, PATCH (inativar), DELETE, GET e GET por id/designação
    - Designação obrigatória e única (sem distinguir maiúsculas)
    - Um género associado a publicações não pode ser eliminado (409), apenas
      inativado. GenreHasPublications devolve false até existir o modelo
      Publication (TODO US010)
    
    Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

M	CATALOGO_BE/CATALOGO_BE.http
A	CATALOGO_BE/Controllers/GenresController.cs
M	CATALOGO_BE/Models/CatalogContext.cs
A	CATALOGO_BE/Models/DTO/Genre2create_dto.cs
A	CATALOGO_BE/Models/DTO/Genre2detail_dto.cs
A	CATALOGO_BE/Models/DTO/Genre2listing_dto.cs
A	CATALOGO_BE/Models/DTO/Genre2updateStatus_dto.cs
A	CATALOGO_BE/Models/DTO/Genre2update_dto.cs
A	CATALOGO_BE/Models/Genre.cs
A	CATALOGO_BE/Repositories/GenreRepository.cs
A	CATALOGO_BE/Services/GenreService.cs

commit 989b7da8ea05ea09bee79d99cd71369e2bd3b98e	refs/remotes/origin/US002 (origin/US002)
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Fri Oct 9 11:39:16 2026 +0100

    feat(tipos-publicacao): US002 alterar e inativar tipo de publicação
    
    - PUT api/PublicationTypes/{id|designação}: altera só os campos enviados
      (PublicationType2update_dto), com as mesmas validações da US001;
      a regra dos destaques é verificada sobre o resultado final
    - PATCH api/PublicationTypes/{id|designação}: ativa/inativa o tipo
      (PublicationType2updateStatus_dto)
    - Validações do Service extraídas para métodos auxiliares partilhados
      com o registo
    - Um tipo inativo não pode ser usado em novas submissões (a verificar na
      US010); as publicações existentes não são afetadas
    
    Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

M	CATALOGO_BE/CATALOGO_BE.http
M	CATALOGO_BE/Controllers/PublicationTypesController.cs
A	CATALOGO_BE/Models/DTO/PublicationType2updateStatus_dto.cs
A	CATALOGO_BE/Models/DTO/PublicationType2update_dto.cs
M	CATALOGO_BE/Repositories/PublicationTypeRepository.cs
M	CATALOGO_BE/Services/PublicationTypeService.cs

commit 53a579ee2ebaecd6c27272c74437b2eb3d14bf96	refs/remotes/origin/US001 (origin/US001)
Author: Luis782-gif <1241734@isep.ipp.pt>
Date:   Fri Oct 9 11:38:44 2026 +0100

    feat(tipos-publicacao): US001 registar tipo de publicação
    
    - Modelo PublicationType (designação única, unidade de extensão Page/Minute,
      admite destaques, formatos aceites, ativo) e DTOs create/detail/listing
    - PublicationTypeRepository, PublicationTypeService e PublicationTypesController
      (POST, GET e GET por id/designação)
    - Validações: designação obrigatória e única (sem distinguir maiúsculas),
      unidade Page/Minute, tipos em minutos não admitem destaques,
      pelo menos um formato válido (normalizados em maiúsculas)
    - Estrutura alinhada com o heroes.net: pasta Models, base de dados InMemory
      no Program.cs, global.json (SDK 9.0.100), NotFoundException
    
    Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

M	CATALOGO_BE/CATALOGO_BE.http
A	CATALOGO_BE/Controllers/PublicationTypesController.cs
R074	CATALOGO_BE/models/CatalogContext.cs	CATALOGO_BE/Models/CatalogContext.cs
A	CATALOGO_BE/Models/DTO/PublicationType2create_dto.cs
A	CATALOGO_BE/Models/DTO/PublicationType2detail_dto.cs
A	CATALOGO_BE/Models/DTO/PublicationType2listing_dto.cs
R100	CATALOGO_BE/models/DTO/Publisher2detail_dto.cs	CATALOGO_BE/Models/DTO/Publisher2detail_dto.cs
R100	CATALOGO_BE/models/DTO/Publisher2listing_dto.cs	CATALOGO_BE/Models/DTO/Publisher2listing_dto.cs
A	CATALOGO_BE/Models/PublicationType.cs
R100	CATALOGO_BE/models/publisher.cs	CATALOGO_BE/Models/publisher.cs
M	CATALOGO_BE/Program.cs
A	CATALOGO_BE/Repositories/PublicationTypeRepository.cs
A	CATALOGO_BE/Services/PublicationTypeService.cs
A	CATALOGO_BE/Utils/NotFoundException.cs
A	CATALOGO_BE/global.json
</pre>

</details>

#### 1241854@isep.ipp.pt
<details>
<summary>Diff</summary>

<pre>
 /CATALOGO_BE/Controllers/SubscriptionPlansController.cs       |   62 +++
 /CATALOGO_BE/Repositories/SubscriptionPlanRepository.cs       |   60 +++
 /CATALOGO_BE/Services/SubscriptionPlanService.cs              |  183 ++++++++++
 CATALOGO_BE/CATALOGO_BE.http                                  |  108 +++++
 CATALOGO_BE/Controllers/SubscriptionPlansController.cs        |   38 ++
 CATALOGO_BE/Models/CatalogContext.cs                          |    8 
 CATALOGO_BE/Repositories/SubscriptionPlanRepository.cs        |    7 
 CATALOGO_BE/Services/SubscriptionPlanService.cs               |  107 +++++
 b/CATALOGO_BE/CATALOGO_BE.http                                |  112 ++++++
 b/CATALOGO_BE/Controllers/SubscriptionPlansController.cs      |    7 
 b/CATALOGO_BE/Models/CatalogContext.cs                        |    8 
 b/CATALOGO_BE/Models/DTO/SubscriptionPlan2create_dto.cs       |   11 
 b/CATALOGO_BE/Models/DTO/SubscriptionPlan2detail_dto.cs       |   14 
 b/CATALOGO_BE/Models/DTO/SubscriptionPlan2listing_dto.cs      |   11 
 b/CATALOGO_BE/Models/DTO/SubscriptionPlan2public_dto.cs       |   13 
 b/CATALOGO_BE/Models/DTO/SubscriptionPlan2updateStatus_dto.cs |    6 
 b/CATALOGO_BE/Models/DTO/SubscriptionPlan2update_dto.cs       |   13 
 b/CATALOGO_BE/Models/SubscriptionPlan.cs                      |   19 +
 b/CATALOGO_BE/Program.cs                                      |    3 
 b/CATALOGO_BE/Repositories/OpenLibraryRepository.cs           |    1 
 b/CATALOGO_BE/Repositories/SubscriptionPlanRepository.cs      |    8 
 b/CATALOGO_BE/Services/AuthorService.cs                       |    3 
 b/CATALOGO_BE/Services/CatalogService.cs                      |    3 
 b/CATALOGO_BE/Services/GenreService.cs                        |    8 
 b/CATALOGO_BE/Services/IsbnService.cs                         |    5 
 b/CATALOGO_BE/Services/PublicationService.cs                  |   50 !!
 b/CATALOGO_BE/Services/PublicationTypeService.cs              |   10 
 b/CATALOGO_BE/Services/PublisherService.cs                    |    7 
 b/CATALOGO_BE/Services/SubscriptionPlanService.cs             |    2 
 29 files changed, 794 insertions(+), 93 modifications(!)
</pre>
</details>
<details>
<summary>Commits</summary>

<pre>
commit 0aabd9cee4ca42e601c4353baae9db22e44f1e23	refs/remotes/origin/Luana (origin/Luana)
Author: luanaalmeida00 <1241854@isep.ipp.pt>
Date:   Sun Oct 11 20:55:31 2026 +0100

    Algumas mensagens que eram imprimidas estavam em inglês, então estive a corrigir isso

M	CATALOGO_BE/Repositories/OpenLibraryRepository.cs
M	CATALOGO_BE/Services/AuthorService.cs
M	CATALOGO_BE/Services/CatalogService.cs
M	CATALOGO_BE/Services/GenreService.cs
M	CATALOGO_BE/Services/IsbnService.cs
M	CATALOGO_BE/Services/PublicationService.cs
M	CATALOGO_BE/Services/PublicationTypeService.cs
M	CATALOGO_BE/Services/PublisherService.cs
M	CATALOGO_BE/Services/SubscriptionPlanService.cs

commit 40590d4864060d9e779f994de32238984b797ac8	refs/remotes/origin/1241146
Author: luanaalmeida00 <1241854@isep.ipp.pt>
Date:   Fri Oct 9 22:38:26 2026 +0100

    acabei o meu US006 - consultar planos de subscrição ativos (GET) e dei fiz num problema que tínhamos no ficheiro subscriptionPlanRepository

M	CATALOGO_BE/CATALOGO_BE.http
M	CATALOGO_BE/Controllers/SubscriptionPlansController.cs
M	CATALOGO_BE/Models/CatalogContext.cs
A	CATALOGO_BE/Models/DTO/SubscriptionPlan2public_dto.cs
M	CATALOGO_BE/Repositories/SubscriptionPlanRepository.cs
M	CATALOGO_BE/Services/SubscriptionPlanService.cs

commit 85c246fbdcca11929bf9d67e89c8c5800df0e82c	refs/remotes/origin/1241038_branch
Author: luanaalmeida00 <1241854@isep.ipp.pt>
Date:   Fri Oct 9 20:54:45 2026 +0100

    acabei o US005 - alterar e inativar plano de subscrição (PUT e PATCH) com as mesmas validações da US004

M	CATALOGO_BE/CATALOGO_BE.http
M	CATALOGO_BE/Controllers/SubscriptionPlansController.cs
A	CATALOGO_BE/Models/DTO/SubscriptionPlan2updateStatus_dto.cs
A	CATALOGO_BE/Models/DTO/SubscriptionPlan2update_dto.cs
M	CATALOGO_BE/Repositories/SubscriptionPlanRepository.cs
M	CATALOGO_BE/Services/SubscriptionPlanService.cs

commit 96012bbc116c99eb3c6e4db9928ccfe1e6244a20	refs/remotes/origin/1241038_branch
Author: luanaalmeida00 <1241854@isep.ipp.pt>
Date:   Fri Oct 9 20:18:32 2026 +0100

    fiz o US004 - registar plano de subscrição, criei desde o modelo SubscriptionPlan, DTOs, repositório, serviço ao controller (GET e POST api/SubscriptionPlans), tive em atencao as validações: código único, preço, duração, máximo de publicações e tipos de publicação ativos e no Program.cs, removi o UseSqlServer para usar só a base de dados em memória

M	CATALOGO_BE/CATALOGO_BE.http
A	CATALOGO_BE/Controllers/SubscriptionPlansController.cs
M	CATALOGO_BE/Models/CatalogContext.cs
A	CATALOGO_BE/Models/DTO/SubscriptionPlan2create_dto.cs
A	CATALOGO_BE/Models/DTO/SubscriptionPlan2detail_dto.cs
A	CATALOGO_BE/Models/DTO/SubscriptionPlan2listing_dto.cs
A	CATALOGO_BE/Models/SubscriptionPlan.cs
M	CATALOGO_BE/Program.cs
A	CATALOGO_BE/Repositories/SubscriptionPlanRepository.cs
A	CATALOGO_BE/Services/SubscriptionPlanService.cs
</pre>

</details>

