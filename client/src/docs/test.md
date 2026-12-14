## Documentação de testes

Arquivo que especifica os cenários de teste, passo a passo, resultados esperados, resultados obtidos e aponta a respectiva evidência.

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
    **Qual era o resultado esperado:** Mensagem de erro (HTTP 409) exibindo que houve um problema ao realizar o cadastro, pois o cpf já existe.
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
    **Qual era o resultado esperado:** Listagem os dados deve permitir exibir os detalhes da pessoa (botão olho) e a edição permitir alterar os dados (botão lápis).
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

## CT-009 - Visualizar envolvidos.
    **O que foi testado:** Visualização dos envolvidos no relato.
    **Como foi testado:** Acessando a rota /records, clico no botão de visualização (olho) e verifico a seção de envolvidos.
    **Qual era o resultado esperado:** Exibição dos usuários envolvidos.
    **Qual foi o resultado obtido:** Modal exibiu as pessoas no relato na seção de envolvimento.
    **Evidência:** /evidences/involvement-people.pdf


## CT-010 - Visualizar relatante anônimo.
    **O que foi testado:** Exibição de indicador de relatante anônimo no relato.
    **Como foi testado:** Acessando a rota /records, clico no botão de visualização (olho) e verifico a seção de envolvidos há o indicador de relatante anônimo.
    **Qual era o resultado esperado:** Exibição do indicativo de relatante anônima.
    **Qual foi o resultado obtido:** Modal exibiu card relatando que o relatante é anônimo no relato.
    **Evidência:** /evidences/anonymous-person.png

## CT-011 - Cadastrar pessoa no envolvimento.
    **O que foi testado:** Adição de uma pessoa do sistema no envolvimento de um caso.
    **Como foi testado:** Acessando a rota /records, clico no botão de visualização (olho) e verifico a seção de envolvidos. Clico sobre o botão de adicionar e preencho a pessoa Ana Silva no tipo Testemunha.
    **Qual era o resultado esperado:** Pessoa vinculada corretamente no envolvimento.
    **Qual foi o resultado obtido:** Modal exibiu a pessoa recém vinculada na listagem de envolvidos.
    **Evidência:** /evidences/attach-person-record.pdf

## CT-012 - Cadastrar pessoa duplicada no envolvimento.
    **O que foi testado:** Adição de uma pessoa que já está no envolvimento.
    **Como foi testado:** Acessando a rota /records, clico no botão de visualização (olho) e verifico a seção de envolvidos. Clico sobre o botão de adicionar e preencho os dados.
    **Qual era o resultado esperado:** Pessoa não é vinculada no envolvimento novamente.
    **Qual foi o resultado obtido:** Modal exibiu retorno da API relatando que o vínculo falhou, pois a pessoa já está no envolvimento.
    **Evidência:** /evidences/duplicated-person-record.png

## CT-013 - Remover pessoa do envolvimento.
    **O que foi testado:** Remoção de uma pessoa que já estava no envolvimento.
    **Como foi testado:** Acessando a rota /records, clico no botão de visualização (olho) e verifico a seção de envolvidos. Clico sobre o botão de remoção (lixeira).
    **Qual era o resultado esperado:** Pessoa é removida do envolvimento.
    **Qual foi o resultado obtido:** Modal exibiu a seção atualizada, sem o pessoa removida, e uma mensagem de sucesso.
    **Evidência:** /evidences/remove-person-record.png

## CT-014 - Alternância de indicativo de anonimato.
    **O que foi testado:** Verificação da remoção do indicativo de anônimo ao adicionar um relatante.
    **Como foi testado:** Acessando a rota /records, clico no botão de visualização (olho) e verifico a seção de envolvidos. Adiciono a pessoa Bruno Costa como Relatante.
    **Qual era o resultado esperado:** O indicador se torna de relato identificado.
    **Qual foi o resultado obtido:** Modal fez a troca de relato anônimo para relato identificado após vincular o relatante.
    **Evidência:** /evidences/alter-anonymous-indicator.png

## CT-015 - Vínculo da mesma pessoa em relatos diferentes
    **O que foi testado:** Verificação de uma pessoa vinculada em diferentes relatos.
    **Como foi testado:** Acessando a rota /records, clico no botão de visualização (olho) de dois relatos distintos e verifico a seção de envolvidos.
    **Qual era o resultado esperado:** Ambos os relatos devem conter a mesma pessoa vinculada.
    **Qual foi o resultado obtido:** Ambos os relatos exibiram a mesma pessoa na seção de envolvidos.
    **Evidência:** /evidences/attach-person-diff-record.pdf

## CT-016 - Tentantiva de vínculo de uma mesma pessoa no relato onde ela foi removida
    **O que foi testado:** Verificação do novo vínculo de uma pessoa vinculada e removida em um relato.
    **Como foi testado:** Acessando a rota /records, clico no botão de visualização (olho) de um relato e tento inserir a pessoa Bruno Costa novamente em um relato onde ele já esteve vinculado.
    **Qual era o resultado esperado:** Operação não é concluída por conta do soft delete que mantém o registro no banco de dados e violaria a integridade do banco se inserisse.
    **Qual foi o resultado obtido:** Front exibe uma mensagem comunicando que não foi possível re-adicionar o envolvido.
    **Evidência:** /evidences/reattach-person-record.png