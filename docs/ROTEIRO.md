# Roteiro de testes no Forge

Versão testada: **0.9.18.6**. Décima primeira rodada, com desfazer corrigido, Falha Crítica Revisada, projéteis e esquiva. Use só os personagens fictícios da pasta `fichas-de-teste`.

Em caso de erro, tire uma foto da tela. Se conseguir, aperte F12, abra a aba **Console** e fotografe as linhas vermelhas.

## Atualização

### Atualizar o sistema (u1)

1. Publique a versão 0.9.18.6 no GitHub, seguindo o arquivo **1_COMO_PUBLICAR.txt**.
2. No Bazaar do Forge, atualize só o **naruto-rpg-lab** e abra o mundo LAB Naruto.

**Deve acontecer:** O mundo abre sem mensagem vermelha.

- [ ] Certo

## Desfazer e falha crítica

### Desfazer antes do dano (g1)

1. Com um ninja lento e outro rápido, interrompa o lento, termine a ação do rápido e volte ao lento.
2. Role o dano do lento e clique na setinha do cartão **antes** de aplicar o dano.

**Deve acontecer:** O botão **Rolar Manobra** da janela Sua Vez volta a funcionar. Nenhum dado rola sozinho.

- [ ] Certo

### Falha Crítica Revisada (g2)

1. Nas configurações do sistema, ative **Falha Crítica Revisada**.
2. Faça várias rolagens com poucos dados, na ficha e no combate.

**Deve acontecer:** Só aparece falha crítica quando nenhum dado teve sucesso e saiu pelo menos um 1.

- [ ] Certo

## Projéteis

### Declarar o alvo (p1)

1. Dê **Chakra Ball** a um ninja. Na vez dele, revele a carta longe demais do Gorou.
2. Aproxime o ninja e revele de novo.

**Deve acontecer:** Longe demais, o sistema avisa e não gasta Chakra. No alcance, o chat mostra o alvo e a distância.

- [ ] Certo

### Saltar o projétil (p2)

1. Faça o Gorou escolher **Jump**, mais rápido que a Chakra Ball contra ele.
2. Depois que a Chakra Ball for revelada, interrompa, revele o Jump e escolha **Evitar o projétil**.

**Deve acontecer:** Cada um rola seus dados. Se o Gorou vencer ou empatar, não há dano. Se perder, o atacante rola o dano sem pagar de novo.

- [ ] Certo

### Saltar uma kunai (p3)

1. Repita com um **Arremesso** de kunai contra o Gorou.
2. No salto, escolha **Evitar: é um projétil contra mim**.

**Deve acontecer:** A esquiva é rolada do mesmo jeito. Aqui, se ele esquivar, só não aplique o dano.

- [ ] Certo

## Com jogador

### Dois computadores (j1)

1. Com um jogador em janela anônima, repita o teste do salto: o Narrador ataca e o jogador salta.

**Deve acontecer:** O jogador interrompe, escolhe a esquiva e rola os próprios dados sem ajuda.

- [ ] Certo
