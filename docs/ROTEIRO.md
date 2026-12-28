# Roteiro de testes no Forge

Versão testada: **0.9.18.1**. Sexta rodada, com os botões de prender e escapar. Use só os personagens fictícios da pasta `fichas-de-teste`.

Em caso de erro, tire uma foto da tela. Se conseguir, aperte F12, abra a aba **Console** e fotografe as linhas vermelhas.

## Atualização

### Atualizar o sistema (u1)

1. Publique a versão 0.9.18.1 no GitHub, seguindo o arquivo **1_COMO_PUBLICAR.txt**.
2. No Bazaar do Forge, atualize só o **naruto-rpg-lab** e abra o mundo LAB Naruto.

**Deve acontecer:** O mundo abre sem mensagem vermelha. Se houver fichas com jutsus antigos, aparece a janela **Atualizar jutsus nas fichas?**

- [ ] Certo

### Atualizar as fichas (u2)

1. Se a janela não apareceu, clique em **Atualizar jutsus das fichas**, no topo da aba Atores.
2. Leia a lista e confirme.

**Deve acontecer:** A lista mostra o que muda em cada ninja. Depois, as fichas mantêm Saúde, Chakra e anotações. Se já estava tudo em dia, só aparece um aviso.

- [ ] Certo

## Kage Mane (Nara)

### Prender (n1)

1. Crie um combate entre o Nara e o Gorou. Você controla os dois.
2. Clique em **Iniciar Turno**. Escolha Kage Mane para o Nara e um golpe para o Gorou. Clique em **Iniciar Execução**.
3. Na vez do Nara, revele a manobra. No cartão do chat, clique em **Prender pela sombra**, marque o Gorou, escreva distância 2 e confirme.

**Deve acontecer:** O chat diz que o Gorou foi capturado. Se ele ainda não tinha agido, perde a ação.

- [ ] Certo

### Fugir e sustentar (n2)

1. Complete a ação e clique em **Próximo Turno**. O sistema pede a fuga antes de avançar.
2. Clique em **Tentar fuga**. Se falhar, clique em **Sustentar a sombra** e depois em **Próximo Turno**.

**Deve acontecer:** O Gorou fica sem ação no turno novo, e o Nara pode escolher outra carta. Se a fuga der certo, repita o teste n1.

- [ ] Certo

### Soltar antes das cartas (n3)

1. Com o Gorou preso e as cartas ainda não reveladas, clique em **Encerrar vínculo** no chat.

**Deve acontecer:** O Gorou fica livre e já pode escolher uma carta neste turno.

- [ ] Certo

## Corrente e insetos

### Uzumaki Sealing Chain (c1)

1. Em um combate novo, use a corrente do Uzumaki no Gorou.
2. Se prender, passe o turno, falhe a fuga e clique em **Manter**.

**Deve acontecer:** Há uma disputa de dados, e empate não prende. No turno seguinte, a carta da corrente já vem escolhida.

- [ ] Certo

### Instalar o sistema (i1)

Siga a seção **Instalar no Forge** do [README](../README.md).

**Deve acontecer:** O primeiro sucesso tira 1 de Saúde. Os outros tiram Chakra do Gorou, direto na ficha.

- [ ] Certo

## Com jogador

### O jogador usa o próprio botão (j1)

1. Entre como jogador em uma janela anônima, dono do Nara. Deixe a sua janela de Narrador aberta.
2. Faça o jogador usar o Kage Mane no Gorou pelo botão do chat.

**Deve acontecer:** Funciona sem você clicar em nada. O jogador não vê os botões do Gorou.

- [ ] Certo

## Impressões de uso

- O que ficou confuso ou lento no combate?
- Os textos dos botões dizem o que você precisa fazer?
- A partida com o amigo já tem data?
