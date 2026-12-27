# Roteiro de testes no Forge

Versão testada: **0.9.17.6**. Segunda rodada, com o que mudou desde a 0.9.17.5. Use só os personagens fictícios da pasta `fichas-de-teste`.

Os testes com jogador precisam de um segundo navegador ou de uma janela anônima. Em caso de erro, tire uma foto da tela. Se conseguir, aperte F12, abra a aba **Console** e fotografe as linhas vermelhas.

## Atualização

### Atualizar o sistema (u1)

1. Publique a versão 0.9.17.6 no GitHub, seguindo o arquivo **1_COMO_PUBLICAR.txt**.
2. No Bazaar do Forge, clique em **Update All Packages** e escolha só o **naruto-rpg-lab**.
3. Abra o mesmo mundo LAB Naruto.

**Deve acontecer:** O mundo abre sem mensagem vermelha, e os personagens da primeira rodada continuam lá.

- [ ] Certo

## Importar e atualizar, como Narrador

### Prévia legível e elemento na ficha (f1)

1. Apague as Aikos antigas e importe **1_Aiko.json**.
2. Leia a prévia e clique em **Criar personagem**.
3. Olhe os Antecedentes em Características.

**Deve acontecer:** Todo o texto da prévia é legível. A ficha mostra **Afinidade Elemental • Fogo 3**.

- [ ] Certo

### Aviso de nome repetido (f2)

1. Importe **2_Aiko_homonima.json**, leia o aviso e confirme.

**Deve acontecer:** Um quadro vermelho avisa que será criado outro personagem. A nova aparece na lista como **Aiko (2)**.

- [ ] Certo

### Atualizar a Aiko (f5)

1. Na primeira Aiko, suba Força para 3 e confira que Soco está em 0.
2. No menu do topo da ficha, clique em **Importar Meu Personagem** e escolha **3_Aiko_atualizada.json**.
3. Veja se a prévia mostra **Soco: 0 → 1** e clique em **Atualizar este personagem**.
4. Leia a janela que aparece no fim e tire uma foto dela.

**Deve acontecer:** Soco fica 1 e Força fica 3. Se algo impedir, a janela final diz o motivo. **Este é o teste mais importante.**

- [ ] Certo

### Segundo elemento (f6)

1. Na Aiko, aba Antecedentes, clique na chama ao lado de Afinidade Elemental.
2. Coloque Fogo 3 e Vento 2 e confirme.

**Deve acontecer:** A ficha mostra **Fogo 3, Vento 2**.

- [ ] Certo

## Usar como jogador

### Sem permissão para criar (j2)

1. Como Narrador, desmarque **Create New Actors** para Player e recarregue a tela do jogador.
2. No jogador, abra o botão **Preparar Ficha** e avance até o fim.

**Deve acontecer:** No lugar de Criar Personagem aparece Preparar Ficha. No final só é possível exportar.

- [ ] Certo

### Com permissão para criar (j3)

1. Marque de novo a permissão e recarregue a tela do jogador.

**Deve acontecer:** Aparece só **Criar Personagem**. O botão Create Actor do Foundry some para o jogador.

- [ ] Certo

### Ficha bloqueada (j6)

1. Bloqueie a ficha do jogador.
2. No jogador, tente mudar Honra e Glória e criar um efeito.
3. Como Narrador, mude um ponto de Honra.

**Deve acontecer:** O jogador não vê esses botões. O Narrador continua podendo mudar.

- [ ] Certo

## Combate e itens

### Soco ou Chute por botão (c3)

1. Suba o Chute do Raiden para 3.
2. Em um combate, escolha a **Willow Dance**.

**Deve acontecer:** Aparecem os botões Soco e Chute. Com o Chute abaixo de 3, a carta usa Soco sem perguntar.

- [ ] Certo

### Alvos da Gian por botão (c5)

1. Escolha a Gian e, na vez do Raiden, clique em **Revelar Manobra**.

**Deve acontecer:** Aparecem três botões, com Dano 12, 11 e 10.

- [ ] Certo

### Sem o baralho (c10)

1. Procure os botões Gerar Cartas e Devolver Cartas.
2. Conte os cliques para escolher uma manobra pela janela de seleção.

**Deve acontecer:** Os botões de cartas sumiram. Anote quantos cliques foram.

- [ ] Certo

### Origem do dano (x1)

1. Abra um jutsu criado à mão. Pode ser o da primeira rodada.
2. Em Origem do dano, escolha Atributo + Técnica, Força, Soco e 4. Clique em **Salvar origem**.
3. Feche e abra o item.

**Deve acontecer:** As opções aparecem e o que você salvou continua lá.

- [ ] Certo

### Arremessar gasta uma kunai (x2)

1. Na Aiko, suba Arremesso para 1 e, na aba Jutsus, clique em **Adicionar Manobras Básicas**.
2. Em Recursos, equipe a Kunai no ícone da mão e anote a quantidade.
3. Na aba Jutsus, clique no nome da manobra **Arremesso** e role com a Kunai marcada.

**Deve acontecer:** A Kunai entra na rolagem, um aviso diz quantas restam e a quantidade cai 1.

- [ ] Certo

## Impressões de uso

- As novas janelas ficaram claras? O que mudaria nelas?
- O combate ficou mais rápido que na primeira rodada?
- O que falta para você jogar uma sessão curta de teste?
