# Relatório de Avaliação Heurística — Projeto 1

- Autor: João Kleber Sousa Medeiros (inspeção, testes e prints feitos com apoio do Claude, assistente de IA)
- Projeto: Barbearia, sistema de gerenciamento de clientes e agendamentos
- O que foi avaliado: frontend local (`frontend/`), com a API de `backend/` e clientes fictícios
- Navegador: Chrome 159

## Lighthouse (Acessibilidade, Desktop)

- Antes das correções: 100 / 100 ![Lighthouse antes](docs/s6/lighthouse-antes.png)
- Depois das correções: 100 / 100 ![Lighthouse depois](docs/s6/lighthouse-depois.png)

A nota já era 100 porque a tela nasceu com idioma, título, rótulos e contraste corretos. Nenhum dos problemas abaixo foi apontado pela ferramenta: todos vieram do uso da tela e do teste do teclado.

## Teste do teclado

- Consegui cadastrar um item só com o teclado? Sim. O Tab passa por todos os campos e botões, e Enter envia o formulário.
- O foco é visível? Sim, em todos os campos e botões.
- Depois de remover um item, o foco foi para: o início da página (antes); o título "Clientes cadastrados" (depois da correção do problema 2).

## Problema 1
- Onde: formulário de cliente, durante a edição
- O que observei: ao trocar o e-mail de Bruno pelo e-mail que já é da Ana, aparece "UNIQUE constraint failed: cliente.email". No cadastro, o mesmo erro aparece em português.
- Heurística violada: 9 (reconhecer, diagnosticar e sair do erro)
- Gravidade: 3
- Correção proposta: verificar o e-mail repetido também na edição e mostrar "Já existe um cliente com este e-mail"
- Evidência: ![Mensagem do banco de dados na tela](docs/s6/p1.png)

## Problema 2
- Onde: lista de clientes, botão Remover; formulário, botão Cancelar
- O que observei: usando só o teclado, depois de remover um cliente nenhum elemento fica com o foco, e o próximo Tab recomeça no topo da página. O mesmo acontece ao cancelar uma edição.
- Heurística violada: WCAG, Operável (acessibilidade, específico de SPA)
- Gravidade: 3
- Correção proposta: levar o foco para o título da lista depois de remover e para o campo Nome depois de cancelar
- Evidência: antes ![Cliente removido, sem foco em lugar nenhum](docs/s6/p2.png) e depois ![Cliente removido, com o foco no título da lista](docs/s6/p2-depois.png)

## Problema 3
- Onde: lista de clientes, botão Remover
- O que observei: com a API demorando 1,5 segundo, depois de confirmar a remoção a tela não mostra nada. A linha continua lá e o botão continua ativo, então parece que o clique não funcionou.
- Heurística violada: 1 (visibilidade do status do sistema), específico de SPA
- Gravidade: 3
- Correção proposta: mostrar "Removendo Carla Dias…" na região de avisos e desabilitar os botões da linha até a resposta chegar
- Evidência: ![Remoção em andamento, sem nenhum aviso](docs/s6/p3.png)

## Problema 4
- Onde: confirmação de remoção
- O que observei: a pergunta é "Remover o cliente #4?". É preciso conferir na tabela, que fica escurecida atrás da janela, quem é o cliente 4.
- Heurística violada: 6 (reconhecer em vez de lembrar)
- Gravidade: 3
- Correção proposta: mostrar o nome do cliente e avisar que a ação não pode ser desfeita
- Evidência: antes ![Confirmação com o número do cliente](docs/s6/p4.png) e depois ![Confirmação com o nome do cliente](docs/s6/p4-depois.png)

## Problema 5
- Onde: região de avisos, ao começar uma edição
- O que observei: depois de um erro no cadastro ("Informe o nome."), cliquei em Editar no Bruno. O formulário foi preenchido, mas o erro antigo continuou na tela, como se fosse da edição. O título do formulário também continua "Clientes".
- Heurística violada: 1 (visibilidade do status do sistema)
- Gravidade: 2
- Correção proposta: limpar o aviso ao iniciar a edição e trocar o título para "Editando: Bruno Souza"
- Evidência: ![Erro antigo durante a edição](docs/s6/p5.png)

## Problema 6
- Onde: formulário de cliente
- O que observei: com telefone inválido, o erro aparece só no topo da página. O campo Telefone não é marcado e o foco continua onde estava, no campo Idade.
- Heurística violada: 9 (reconhecer, diagnosticar e sair do erro) e WCAG, Compreensível (acessibilidade)
- Gravidade: 2
- Correção proposta: mostrar a mensagem junto do campo, marcar o campo como inválido e levar o foco até ele
- Evidência: ![Erro longe do campo Telefone](docs/s6/p6.png)

## Problema 7
- Onde: lista de clientes, botões Editar e Remover
- O que observei: todas as linhas têm botões com o mesmo nome. Para quem usa leitor de tela, a navegação por Tab anuncia "Editar, Remover, Editar, Remover", sem dizer de qual cliente.
- Heurística violada: WCAG, Perceptível e Operável (acessibilidade)
- Gravidade: 2
- Correção proposta: dar a cada botão um nome completo com `aria-label`, como "Remover Ana Lima"
- Evidência: ![Botões iguais em todas as linhas](docs/s6/p2.png)

## Problema 8
- Onde: cabeçalho e primeira coluna da lista
- O que observei: o subtítulo "SPA em Vanilla JS consumindo a API da Semana 3" e a coluna "#" com o id do banco não dizem nada a quem trabalha na barbearia.
- Heurística violada: 8 (design estético e minimalista)
- Gravidade: 1
- Correção proposta: trocar o subtítulo por "Clientes e agendamentos" e tirar a coluna do id
- Evidência: ![Subtítulo técnico e coluna do id](docs/s6/p2.png)

## Correções feitas

| Problema | O que mudei | Commit |
|----------|-------------|--------|
| 2 | O foco vai para o título da lista depois de remover e para o Nome depois de cancelar | 1bc7747 |
| 4 | A confirmação mostra o nome do cliente e avisa que não dá para desfazer | 1e13af3 |

## Resumo

- Total de problemas: 8
- De gravidade 3 ou 4: 4
- De acessibilidade: 3 (problemas 2, 6 e 7) · Específicos de SPA: 2 (problemas 2 e 3)
- Os 3 que vou resolver no Projeto 2 (protótipo da próxima semana):
  1. Problema 1: a mensagem do banco de dados não ajuda o usuário a corrigir o e-mail.
  2. Problema 3: sem aviso durante a remoção, a pessoa clica de novo ou acha que o sistema travou.
  3. Problema 6: com o erro longe do campo, é preciso procurar o que corrigir.
