# Commit message quality

Weak messages are those shorter than 8 characters or matching generic messages such as `fix`, `update`, `change`, `changes`, `wip`, or `test`.

|author_email|total_commits|descriptive|weak|descriptive_%|weak_%|
|---|---:|---:|---:|---:|---:|
|1241038@isep.ipp.pt|3|3|0|100.0|0.0|
|1241072@isep.ipp.pt|3|3|0|100.0|0.0|
|1241146@isep.ipp.pt|4|4|0|100.0|0.0|
|1241173@isep.ipp.pt|4|4|0|100.0|0.0|
|1241734@isep.ipp.pt|11|11|0|100.0|0.0|
|1241854@isep.ipp.pt|5|5|0|100.0|0.0|

## Sample messages

### 1241038@isep.ipp.pt

- `f083c0c` [descriptive] US031: avaliar uma publicação cuja leitura foi concluída (LEITURA_BE)
- `de4d922` [descriptive] US030: criar, listar, alterar e eliminar notas numa publicação (LEITURA_BE)
- `86730cb` [descriptive] US029: criar, listar e eliminar destaques numa publicação (LEITURA_BE)

### 1241072@isep.ipp.pt

- `d83e69d` [descriptive] US037 - catralogo apresenta classificaçao media...
- `1203b7c` [descriptive] realizei o US 036 - a pub so pode ser retirada se nao estiver na biblio, ajeitei tb o us034 pois tinha um erro.
- `681e04f` [descriptive] fiz a US035, a editora é capaz de consultar as estatisticas das pubs...

### 1241146@isep.ipp.pt

- `7bb76b6` [descriptive] testes postman para US032, US033, US034
- `dccd255` [descriptive] feat: implementa US034 (consulta publica de medias e comentarios aprovados)
- `1964730` [descriptive] feat: implementa US033 (listar e moderar comentários)
- `83ddc8c` [descriptive] feat: implementa US032 (alterar e eliminar avaliações)

### 1241173@isep.ipp.pt

- `ed33fb9` [descriptive] #51 Implementa a US028 (marcadores)
- `f04acd5` [descriptive] #50 Implementa a US027 (ler página seguinte ou anterior)
- `09f0bd4` [descriptive] #49 Implementa a US026 (estantes pessoais)
- `64ffcb2` [descriptive] chore: estrutura LEITURA_BE (Node.js, Express 5)

### 1241734@isep.ipp.pt

- `482f2d8` [descriptive] Realizei alguma resolução de erros(commit foi mal no ultimo)
- `f1cebe4` [descriptive] Realizei resolução de alguns erros
- `0f5bbce` [descriptive] #44 FIz todas as alterações necessárias para a US021
- `d4b54fd` [descriptive] #43 Fiz as alterações necesárias para a implementação da US020 e resolvi alguns erros que não estavam a permitir a aplicação iniciar
- `9570091` [descriptive] #42 Realizei as alterações necessárias para a implementação da US019

### 1241854@isep.ipp.pt

- `5c212eb` [descriptive] estive a dar fix em algumas colecoes do postman que estavam a dar erro
- `c830d5b` [descriptive] fiz a US025 (remover publicação da biblioteca pessoal). o DELETE elimina os marcadores, destaques e notas da publicação e retira-a de todas as estantes do leitor; criei um modelo de marcador mínimo para a US028 reutilizar #48
- `f8f339f` [descriptive] fiz a US024 (listar a biblioteca pessoal). o GET devolve título, capa, tipo e progresso de leitura de cada publicação, com filtro opcional por estado de leitura e/ou por estante; criei um modelo de estante mínimo para a US026 reutilizar #47
- `4d77d1a` [descriptive] fiz a US023 (adicionar publicacao à biblioteca pessoal). o POST valida a subscrição ativa, o estado PUBLICADA, o tipo incluído no plano, o limite do plano e se a publicação já está na biblioteca; os dados da publicação vêm do CATALOGO_BE por HTTP e o progresso fica POR LER #46
- `2d8e4e8` [descriptive] fiz a US022 (consultar historico e cancelar subscricoes). o GET lista o histórico do leitor; o PUT cancela um pedido PENDENTE ou a subscrição ATIVA; o estado "expirada" é calculado a partir da data de fim (logo, não é guardado na BD por enquanto) #45

