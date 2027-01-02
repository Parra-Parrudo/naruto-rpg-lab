# Naruto RPG LAB

Versão **experimental** do sistema Naruto RPG para **Foundry VTT 14**, usada para testar as novas regras antes de elas chegarem ao sistema principal.

**Versão atual: 0.9.19.0 (Foundry 14, em pré-lançamento).** Use só em um mundo novo, com personagens fictícios. Ela tem ID próprio (`naruto-rpg-lab`) e não substitui o sistema `naruto-rpg`. Não há migração entre os dois.

## Instalar no Forge

### Pelo link (recomendado)

1. No Forge, abra o **Bazaar** e escolha **Install From Manifest** na lateral.
2. Cole este endereço:

```
https://github.com/Parra-Parrudo/naruto-rpg-lab/releases/download/v0.9.19.0/system.json
```

3. Confirme que o nome é **naruto-rpg-lab** e instale.
4. Se o sistema não aparecer, pare e ligue o servidor de novo.

Também funciona pela tela de Setup do Foundry: **Game Systems → Install System**, com o mesmo endereço em **Manifest URL**.

### Pelo arquivo ZIP

1. Baixe `naruto-rpg-lab.zip` na página de [Releases](https://github.com/Parra-Parrudo/naruto-rpg-lab/releases). Não extraia.
2. Entre em forge-vtt.com/setup e pare o servidor.
3. Em **Table Tools**, clique em **Summon Import Wizard**.
4. Desligue **Install found packages from the Bazaar**.
5. Escolha o ZIP e clique em **Analyze**.
6. Confirme que o nome é **naruto-rpg-lab**. Se aparecer `naruto-rpg`, cancele.
7. Importe e ligue o servidor de novo.

## Primeiro uso

1. Crie um mundo novo com o sistema **Naruto RPG LAB • Etapa 4**.
2. Entre como Narrador e aceite a importação do **Conteúdo Oficial**. O mesmo botão fica na aba Itens.
3. Na aba Atores, use **Criar Personagem** para montar uma ficha ou **Importar Personagens** para carregar uma ficha NRPG2.
4. Para o jogador criar a própria ficha, libere **Create New Actors** para Player em **Configure Permissions**.

## O que há de novo em relação à 0.9.16

- Motor único de regras para compra, custo, Velocidade e dano.
- Origem do dano registrada em todas as 479 manobras. 51 ficam a critério do Narrador.
- Afinidade registrada por elemento, com desconto de 1 PJ quando é opcional.
- Preço de clã para quem tem Clã Notável 3 ou mais.
- Preços corrigidos em 18 jutsus do livro básico.
- Ficha no formato NRPG2, com prévia em português, backup e proteção do que evoluiu na mesa.
- Dinheiro e quantidade de itens editáveis na ficha.
- Pular Turno e pedidos de jogadores executados pelo Narrador.

### Novidades da 0.9.19.0

- Funciona só no Foundry 14. No Foundry 13, use a 0.9.18.6.
- Efeitos no formato novo. Os dos itens agem de dentro do item, sem cópia na ficha.
- Rolagens privadas no formato novo.
- Arma equipada e alcance aparecem na lista de manobras, na janela da vez e no chat.
- A janela do salto diz quem será evitado, ou por que não dá para evitar.
- O cartão mostra a conta inteira dos dados 1.

### Novidades da 0.9.18.6

- Chakra Ball e Cutting Slash: o ninja declara o alvo ao revelar a carta. O sistema confere o alcance.
- Salto mais rápido pode evitar o projétil. Cada jogador rola os próprios dados.
- Kunais e outros projéteis: quem salta confirma que o ataque é contra ele e rola a esquiva.
- Nova opção do mundo: Falha Crítica Revisada, desligada por padrão. Vale para todas as rolagens.
- Falha crítica no dano tira 2 de Velocidade da próxima carta também nas técnicas.
- Desfazer devolve o botão da janela Sua Vez, mesmo antes de aplicar o dano.

### Novidades da 0.9.18.5

- Consumíveis aparecem embaixo das manobras. O item vira a carta do turno e o efeito é aplicado pelo cartão do chat.
- Venenos em arma, gás, toque e ingestão. A resistência é pedida sozinha no fim do turno.
- O Narrador desfaz uma ação pelo ícone no cartão. O botão volta a funcionar.
- Todas as rolagens usam o mesmo cartão, com cores de Naruto. Golpes comuns rolam uma vez por turno, atordoam e contam o Bloqueio.
- Tratamento do Aburame com barra de progresso e um clique para continuar.
- Kagemane Shuriken: basta uma arma de arremesso de Thorium equipada.
- Loja com descrição que abre e fecha, e botão + na mochila.

### Novidades da 0.9.18.4

- Loja no Criador, com dinheiro inicial por Recursos, 118 opções e acesso por rank.
- 15 venenos com doses, resistência, penalidades e antídoto. O Narrador recebe um aviso no fim do turno.
- Cartas bloqueadas quando falta o equipamento ou quando um requisito se perde.
- Cada rolagem mostra a técnica, quem age, o alvo e as Características usadas. Botões já usados ficam marcados.
- O Narrador pode refazer uma rolagem pelo ícone no resultado.
- Rolagens da ficha para todos, só com o Narrador ou às cegas.
- Apresamentos alcançam o hexágono vizinho.

### Novidades da 0.9.18.3

- Cada um clica para rolar os próprios dados. Em Configurar Definições, dá para deixar tudo automático.
- Quedas, golpes aéreos e apresamentos sustentados resolvidos por botões. Kippup e Breakfall funcionam sozinhos.
- Nara: Shadow Hand, Kage Nui e Kagemane Shuriken.
- Uzumaki: Correntes Adamantinas em mais de um alvo, com supressão de Jinchuuriki.
- Aburame: Kai do clã, Kikkai fêmea e absorção de venenos.

### Novidades da 0.9.18.2

- Chakra e Força de Vontade são pagos ao revelar a carta, com contador no chat para corrigir.
- No turno novo, quem prende escolhe entre continuar ou soltar, antes das cartas.
- Rolagens de prender e escapar no chat, uma por ninja, compatíveis com o Dice So Nice.
- Ícones de Apresado e Atordoado entram e saem sozinhos.
- Janelas móveis, distância medida pelo mapa e textos mais simples.
- Chakra Expandido soma +3 ao máximo de Chakra na ficha.

### Novidades da 0.9.18.1

- Kage Mane, Uzumaki Sealing Chain e Kikkai's Chakra Feast resolvidos por botões no chat: prender, fugir, manter e soltar.
- Quem está preso ou atordoado fica sem ação no combate.
- O Narrador pode atualizar os jutsus que já estão nas fichas.

### Novidades da 0.9.18.0

- Jutsus da Expansão atualizados pela edição de 468 páginas e 41 registros novos.
- Ao abrir um mundo antigo, o Narrador recebe a oferta de atualizar os jutsus.
- Jutsus de clã com preço para outros ninjas podem ser comprados por qualquer um que cumpra os requisitos.
- Nove preços que faltavam no Livro Básico, como Dragon Kick para Ninjutsu.
- O Criador mostra em português o que falta para comprar cada jutsu.

### Novidades da 0.9.17.8

- Ficha com visual novo: topo compacto, mais espaço entre as características e colunas que se ajustam à janela.
- Saúde, Chakra e Vontade sempre à vista, com botões para gastar e recuperar.
- Descrição do clã e do estilo em um botão de informação.
- Jutsu aberto e posição da página são mantidos quando um valor muda.

### Novidades da 0.9.17.7

- Atualização de ficha corrigida: antes, falhava dentro do Foundry e não terminava a reversão.
- Criador: Antecedentes exigidos pelo clã já vêm comprados e travados.
- Criador: não é possível passar de 7 Pontos de Jutsu. A lista mostra só o que cabe nos pontos e pode ser ordenada.
- Prévia da importação com níveis, quantidades e visual novo.
- Adicionar Manobras Básicas inclui só as das Técnicas que o ninja tem.

### Novidades da 0.9.17.6

- Escolhas de jutsu por botões, sem digitar (Soco ou Chute, alvos da Gian, Kamui, Portões).
- Elemento da Afinidade visível na ficha. O Narrador pode ajustar os elementos na aba Antecedentes.
- Kunai e outras armas de arremesso funcionam com a Técnica Arremesso e gastam 1 unidade por uso.
- Janela de importação legível, com aviso destacado para nomes repetidos e resultado final na tela.
- Ficha bloqueada também protege Renome e efeitos.
- Origem do dano editável em jutsus criados à mão.
- Baralho do Foundry desligado por padrão. Para usar, ligue em **Configurações do sistema**.
- Jogador sem permissão vê **Preparar Ficha**, que só exporta o arquivo.

## Atualizar

No Forge, abra o **Bazaar**, clique em **Update All Packages** e escolha só o **naruto-rpg-lab**. O mundo de teste continua o mesmo.

## Ainda não funciona

- Chakra e Força de Vontade não são descontados automaticamente.
- Só dez grupos de jutsus têm todas as regras especiais automatizadas. Os demais usam o cálculo geral.
- Fichas antigas (`.fscharacters` e `NRPG1`) não são aceitas.
- O segredo das cartas vale para a tela, não contra quem abrir o console do navegador.

## Testes

O passo a passo está em [docs/ROTEIRO.md](https://github.com/Parra-Parrudo/naruto-rpg-lab/blob/main/docs/ROTEIRO.md), e os personagens fictícios, na pasta `fichas-de-teste`. Os cálculos e a importação foram testados em simulação. O funcionamento no Foundry real está em validação.

## Remover

Apague primeiro o mundo de teste e depois o sistema **Naruto RPG LAB**. O sistema principal não é afetado.

## Créditos

- **Sistema original (Street Fighter RPG para Foundry):** [Kirlian Silvestre](https://github.com/3darkman/street-fighter), licença MIT
- **Naruto RPG (livro básico):** Jansen Victorino Azevedo
- **Livro de Expansão e conversão:** Leandro Nagy

Projeto de fã, não oficial e sem fins lucrativos. Naruto pertence a Masashi Kishimoto / Shueisha.

## Licença

O código usa a licença [MIT](LICENSE). Ela não cobre os nomes, os textos e o conteúdo dos livros e da obra original, que pertencem aos respectivos autores.
