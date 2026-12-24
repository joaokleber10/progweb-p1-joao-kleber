# S6 · Parte A — Achados no painel de clientes

Avaliador: João Kleber Sousa Medeiros (inspeção e medições feitas com apoio do Claude, assistente de IA)

| # | Onde | O que observei | Heurística | Gravidade (0–4) | Resolvido em |
|---|------|----------------|------------|-----------------|--------------|
| 1 | Botão de salvar | Está escrito "POST", um termo técnico | 2 (mundo real) | 3 | Conserto 3 |
| 2 | Campos do formulário | As dicas são `nm_cliente`, `nr_doc` e `ds_email`, e somem quando se digita | 6 (reconhecer em vez de lembrar) | 3 | Conserto 3 |
| 3 | Campo do CPF | Recusa `111.222.333-44` sem dizer, em nenhum lugar, que só aceita números | 10 (ajuda e documentação) | 3 | Conserto 3 |
| 4 | Canto inferior direito | O erro aparece só como `Erro 422` ou `Erro 409`, em letra de 10 px, e some em 2 segundos | 9 (reconhecer e sair do erro) | 3 | Conserto 3 |
| 5 | Formulário e lista | Depois de clicar em "POST", nada na tela muda por quase 1 segundo; ao abrir, a lista fica em branco | 1 (visibilidade do status) | 3 | Conserto 3 |
| 6 | `✕` da lista | Remove o cliente na hora, sem perguntar e sem confirmar depois | 5 (prevenção de erros) | 4 | Conserto 3 |
| 7 | Edição de um cliente | Os campos são preenchidos, mas o título continua "Registro" e o botão continua "POST" | 1 (visibilidade do status) | 3 | Conserto 3 |
| 8 | Edição de um cliente | Não existe botão para desistir da edição | 3 (controle e liberdade) | 3 | Conserto 3 |
| 9 | Botões | Salvar é vermelho e remover é verde, o contrário do costume | 4 (consistência e padrões) | 3 | Conserto 3 |
| 10 | Topo e lista | Aparecem `store v0.3`, `req`, `env=dev` e a coluna `id`, que só interessam a quem programa | 8 (estético e minimalista) | 2 | Conserto 3 |
| 11 | Títulos | "SISBANK :: MÓDULO CAD_CLI v0.3" e "Registros (GET /clientes)" são jargão | 2 (mundo real) | 2 | Conserto 1 |
| 12 | "POST" e `✕` | O Tab nunca chega neles, e Enter num campo não envia: sem mouse não dá para cadastrar nem remover | 7 (flexibilidade) / WCAG: Operável | 4 | Conserto 3 |
| 13 | Tela inteira | Textos cinza-claros sobre fundo claro, de 10 a 13 px, difíceis de ler | 8 (estético) / WCAG: Perceptível | 3 | Conserto 2 |
| 14 | Links `alt` | Quando recebem o foco pelo Tab, nada muda na tela | WCAG: Operável (foco visível) | 3 | Conserto 2 |

## Lighthouse (Acessibilidade, Desktop)

- Antes dos consertos: 47
- Depois do Passo A6: 93
- Depois do Passo A7: 100
- Depois do Passo A8: 100

Medido com o Lighthouse 13.9.1, Chrome 159, só a categoria *Accessibility*.

## Teste do teclado

- Antes: consegui cadastrar um cliente só com o teclado? **Não.** O Tab passa pelos três campos e pelos três links `alt`, mas não chega em "POST" nem no `✕`, e Enter não envia.
- Depois do Passo A7: o foco passou a aparecer nos links `alt`, mas ainda não dava para cadastrar, mesmo com nota 100.
- Depois: **Sim.** Cadastrei, editei, cancelei uma edição e removi um cliente só com Tab e Enter. Depois de remover, o foco vai para o título "Clientes cadastrados".
