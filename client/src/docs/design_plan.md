## Objetivo

Implementar os épicos Pessoa e Envolvimento, permitindo que membros de comitê realizem operações de gerenciamento de pessoas e associem essas pessoas aos relatos.

Toda a implementação ocorre no diretório client/, mantendo o diretório server/ intacto.

## Etapa inicial — Análise da arquitetura existente

Antes de iniciar a implementação, analisar a estrutura do diretório client/.

Identificar:
- Organização de páginas e componentes.
- Estratégia de roteamento.
- Gerenciamento de estado.
- Padrão de comunicação com a API.
- Padrões de formulários e validação.
- Componentes compartilhados.
- Padrão visual utilizado pela aplicação.
- Verificar se algum módulo necessita de alteração.

OBS: Reutilizar os padrões e componentes existentes sempre que possível.

## Épico 1 — Pessoa

Implementar o cadastro e gerenciamento de pessoas, permitindo que membros de comitê cadastrem, consultem, editem e excluam pessoas.

Funcionalidades:
    Listagem de pessoas cadastradas.
    Pesquisa de pessoas.
    Cadastro de novas pessoas.
    Consulta de informações.
    Edição de dados.
    Exclusão de pessoas.

Campos obrigatórios: Nome completo, CPF, E-mail e Data de nascimento.

Validações:
    Todos os campos são obrigatórios.
    CPF deve possuir exatamente 11 dígitos numéricos.
    CPF deve ser único no sistema.
    E-mail deve possuir formato válido.
    Data de nascimento deve ser válida.
    Tratar erros retornados pela API, especialmente HTTP 409 para CPF duplicado.

Esses dados deverão permanecer disponíveis nos formulários e nas operações que necessitem deles.



## Épico 2 — Envolvimento

Permitir que pessoas cadastradas sejam associadas aos relatos, identificando seus respectivos papéis.

    Tipos de envolvimento:
        Relatante  -> whistleblower
        Testemunha -> witness
        Vítima     -> victim
        Denunciado -> denounced
    
    Funcionalidades:
        Consultar envolvidos de um relato.
        Associar uma pessoa a um relato.
        Selecionar o tipo de envolvimento.
        Remover um envolvimento.
        Apresentar indicador visual de anonimato.

    Regras de negócio:
        Uma pessoa pode aparecer apenas uma vez por relato.
        Uma pessoa pode participar de diferentes relatos.
        Um relato sem envolvimento do tipo whistleblower é considerado anônimo.
        O indicador de anonimato deverá utilizar o campo is_anonymous retornado pela API.

## Interface e experiência do usuário
    Pessoas -> Criar uma página de gerenciamento contendo:
        Tabela de pessoas.
        Campo de pesquisa.
        Ações de cadastro, consulta, edição e exclusão.
        Formulários com validações.
        Mensagens de sucesso e erro.

    CPF e e-mail deverão ser ocultados na apresentação dos dados.

    Envolvimentos -> Adicionar uma seção de pessoas envolvidas na visualização dos relatos.

    A seção deverá apresentar:
        Nome da pessoa.
        Tipo de envolvimento.
        Opção para adicionar envolvidos.
        Opção para remover vínculos.
        Indicador visual de anonimato.

O anonimato deverá possuir destaque visual para facilitar a identificação pelo membro de comitê.



## Decisões técnicas

    Utilizar React e TypeScript.
    Utilizar Ant Design para construção dos componentes.
    Utilizar React Context API, respeitando o padrão existente.
    Organizar a comunicação com a API em serviços independentes.
    Seguir os contratos disponibilizados pelo Backend.
    Componentizar elementos para permitir reutilização.
    Considerar o Backend como fonte da verdade das regras de negócio.
    Utilizar Day.js para manipulação e formatação de datas.
    Segregar funcionalidades de acordo com suas responsabilidades.
    Preservar a arquitetura e os padrões existentes do projeto.

Não serão adicionadas bibliotecas sem necessidade.



## Integração com a API
    Pessoas:
        GET	   /people	    -> Listar pessoas
        GET	   /people/{id} -> Consultar pessoa
        POST   /people      -> Cadastrar pessoa
        PUT	   /people/{id} -> Atualizar pessoa
        DELETE /people/{id} -> Excluir pessoa
    
    Envolvimentos:
        GET	   /records/{record_id}/involvements      -> Listar envolvidos
        POST   /records/{record_id}/involvements      -> Associar pessoa
        DELETE /records/{record_id}/involvements/{id} -> Remover envolvimento
    
    Tratamento de respostas:
        HTTP 404: registro ou pessoa não encontrada.
        HTTP 409: CPF duplicado ou envolvimento duplicado.
        Erros de validação e falhas de comunicação com servidor.

## Riscos e pontos de atenção

    A API não disponibiliza atualização direta de envolvimentos.
    Uma pessoa não pode ser associada duas vezes ao mesmo relato.
    O anonimato depende da existência de pelo menos um envolvimento do tipo whistleblower.
    O Frontend deverá respeitar as regras de negócio do Backend.
    A implementação deverá preservar a estrutura existente do projeto.
    A exclusão de pessoas deverá considerar possíveis restrições de relacionamento retornadas pela API.
    CPF e e-mail deverão ser protegidos contra exposição desnecessária na interface.

## Critérios de aceite
    Pessoa:
        Cadastrar uma pessoa.
        Visualizar pessoas cadastradas na listagem.
        Pesquisar pessoas.
        Consultar e editar dados.
        Excluir pessoas.
        Impedir cadastro de CPF duplicado.
        Validar campos obrigatórios.
        Ocultar CPF e e-mail nas visualizações gerais.

    Envolvimento:
        Consultar envolvidos de um relato.
        Associar uma pessoa a um relato.
        Selecionar o tipo de envolvimento.
        Remover um envolvimento.
        Impedir duplicação de pessoa no mesmo relato.
        Apresentar corretamente o indicador de anonimato retornado pela API.

## Restrições

    Não modificar arquivos dentro de server/.
    Não implementar funcionalidades fora do escopo definido.
    Manter compatibilidade com as tecnologias e ferramentas existentes.
    Preservar as funcionalidades já implementadas.

## Validação e evidências

Todos os cenários deverão ser testados manualmente.

A documentação deverá ser realizada em Markdown com:
    Cenário testado;
    Passos realizados;
    Resultado esperado;
    Resultado obtido.

OBS: Realizar a montagem de um documento com prints evidenciando o fluxo.