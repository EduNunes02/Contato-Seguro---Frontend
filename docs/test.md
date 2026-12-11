## Documentação de testes

Arquivo que específica o passo a passo dos testes, resultados esperados e resultados obtidos.

## Pessoas

## CT-001 - Acesso a listagem geral de pessoas.
    **O que foi testado:** Listagem de todas as pessoas do sistema.
    **Como foi testado:** Acessando a rota /people no Frontend que realiza a busca no backend.
    **Qual era o resultado esperado:** Retorno dos usuários padrão: Ana, Bruno Costa e Carla Mendes com e-mail e cpf suprimidos.
    **Qual foi o resultado obtido:** O exato mesmo retorno do resultado esperado.
    **Evidência:** /evidences/list-all-people.png

## CT-002 - Cadastro de pessoas.
    **O que foi testado:** Cadastrar uma nova pessoa no sistema.
    **Como foi testado:** Acessando a rota /people, clico no botão "Cadastrar Pessoa" e insiro os dados:
        Nome completo: João Teste
        CPF: 03620883653
        E-mail: joaoteste@email.com
        Data de nascimento: 01/11/2000
    **Qual era o resultado esperado:** Retorno do novo usuário na tela de pessoas e retorno de confirmação.
    **Qual foi o resultado obtido:** Tela atualizada com o novo usuário.
    **Evidência:** /evidences/register-people.pdf

## CT-003 - Duplicação de CPF de pessoas.
    **O que foi testado:** Tentativa de cadastro de uma nova pessoa no sistema com CPF que já existe.
    **Como foi testado:** Acessando a rota /people, clico no botão "Cadastrar Pessoa" e insiro os dados:
        Nome completo: Maria Oliveira
        CPF: 12345678901
        E-mail: maria.oliveira@email.com
        Data de nascimento: 15/05/1995
    **Qual era o resultado esperado:** Mensagem de erro exibindo que houve um problema ao realizar o cadastro, pois o cpf já existe.
    **Qual foi o resultado obtido:** Mensagem de erro exibindo que o CPF já existe na base.
    **Evidência:** /evidences/duplicated-cpf.pdf

## CT-004 - Cadastro com dados incompletos.
    **O que foi testado:** Tentativa de cadastro de uma nova pessoa faltando dados.
    **Como foi testado:** Acessando a rota /people, clico no botão "Cadastrar Pessoa" e insiro os dados:
        Nome completo: Maria Oliveira
        CPF: 111
        E-mail: maria.oliveira@email.com
        Data de nascimento:
    Segundo fluxo: Tentativa com todos os dados vazios.
    **Qual era o resultado esperado:** Inputs da tela alertando a incosistência dos dados.
    **Qual foi o resultado obtido:** Mensagens de erro alertando os problemas dos dados.
    **Evidência:** /evidences/incomplete-register-data.pdf

## CT-005 - Pesquisa de pessoa por nome.
    **O que foi testado:** Utilização da barra de pesquisa para buscar por nome.
    **Como foi testado:** Acessando a rota /people, insiro o texto "João" no input de pesquisa.
    **Qual era o resultado esperado:** Listagem exibe apenas os cadastros que tem semelhança com o texto.
    **Qual foi o resultado obtido:** Exibição do usuário João Teste.
    **Evidência:** /evidences/search-people.png

## CT-006 - Consulta e edição de pessoas.
    **O que foi testado:** Funcionalidades de edição e visualização de dados.
    **Como foi testado:** Acessando a rota /people, clico sobre o botão de "olho" para visualizar os dados. Segundo passo, clico sobre o botão de "lápis" para editar os dados, altero nome: João Lucas e Data de Nascimento: 01/11/2001
    **Qual era o resultado esperado:** Listagem os dados do cadastro e realiza a edição.
    **Qual foi o resultado obtido:** Exibição dos dados atualizados do usuário ao recarregar a listagem.
    **Evidência:** /evidences/read-update-person.pdf

## CT-007 - Edição com CPF duplicado.
    **O que foi testado:** Tentativa de edição de pessoa no sistema com CPF que já existe.
    **Como foi testado:** Acessando a rota /people, clico no botão de edição e insiro o cpf 12345678901
    **Qual era o resultado esperado:** Mensagem de erro exibindo que houve um problema na edição, pois o cpf já existe.
    **Qual foi o resultado obtido:** Mensagem de erro exibindo que o CPF já existe na base.
    **Evidência:** /evidences/duplicated-cpf-edit.png

## CT-008 - Exclusão de pessoa.
    **O que foi testado:** Exclusão de pessoa no sistema.
    **Como foi testado:** Acessando a rota /people, clico no botão de exclusão (lixeira) e confirmo a ação.
    **Qual era o resultado esperado:** Exibição de remoção bem sucedida.
    **Qual foi o resultado obtido:** Mensagem de remoção concluída e atualização da tela com os usuários restantes.
    **Evidência:** /evidences/delete-person.pdf