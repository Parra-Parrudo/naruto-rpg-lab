# Roteiro de testes no Forge

Versão testada: **0.9.18.5**. Décima rodada, com cartões novos, desfazer, consumíveis e venenos refeitos. Use só os personagens fictícios da pasta `fichas-de-teste`.

Em caso de erro, tire uma foto da tela. Se conseguir, aperte F12, abra a aba **Console** e fotografe as linhas vermelhas.

## Atualização

### Atualizar o sistema (u1)

1. Publique a versão 0.9.18.5 no GitHub, seguindo o arquivo **1_COMO_PUBLICAR.txt**.
2. No Bazaar do Forge, atualize só o **naruto-rpg-lab**, abra o mundo LAB Naruto e aceite a atualização do conteúdo oficial.

**Deve acontecer:** O mundo abre sem mensagem vermelha. O botão **Itens e venenos** sumiu da aba Atores.

- [ ] Certo

## Cartões e rolagens

### Golpe comum (g1)

1. Use uma manobra básica no Gorou pela janela **Sua Vez** e clique em **Rolar Manobra**.
2. Clique em **Aplicar Dano** no chat.

**Deve acontecer:** Janela e cartão têm as cores novas. Depois de rolar, o botão da janela fica apagado, e o de dano mostra **✓ Dano aplicado**.

- [ ] Certo

### Desfazer (g2)

1. No golpe do teste anterior, clique na setinha no canto do cartão.
2. Repita com uma técnica, como o Shadow Hand.

**Deve acontecer:** A Saúde volta, o cartão fica riscado e o botão de rolar volta a funcionar. Nenhum dado rola sozinho. O jogador não vê a setinha.

- [ ] Certo

### Dados escondidos (g3)

1. Nas configurações do **Dice So Nice**, procure a opção de dados fantasmas para rolagens ocultas (**Show Ghost dice for hidden rolls**) e escolha mostrar a **todos os jogadores**.
2. Com o jogador, role Furtividade com **Só o Narrador (às cegas)**.

**Deve acontecer:** O jogador vê os dados rolarem com **?** nas faces, sem o resultado.

- [ ] Certo

## Loja e lâmina

### Loja (l1)

1. No Criador, abra a **Descrição** de um item pela setinha e feche.
2. Compre um item e aumente a quantidade pelo **+** na mochila.

**Deve acontecer:** A descrição abre e fecha. O saldo acompanha cada clique.

- [ ] Certo

### Kagemane Shuriken (l2)

1. Equipe uma **Kunai · Thorium** na Nara e escolha o Kagemane Shuriken.
2. Desequipe e tente de novo em outro turno.

**Deve acontecer:** Com a arma equipada, a carta funciona, sem identificar herança. Sem ela, aparece bloqueada.

- [ ] Certo

## Consumíveis e venenos

### Bomba de Fumaça (c1)

1. Dê uma **Bomba de Fumaça** a um ninja. Na escolha de manobras, desça até **Consumíveis** e escolha a bomba.
2. Na vez dele, revele, use e marque o Gorou.

**Deve acontecer:** O Gorou recebe o ícone de cego. Ele some sozinho depois de 2 turnos. A quantidade na ficha diminui.

- [ ] Certo

### Veneno na arma (v1)

1. Dê a um ninja um **Veneno Tsé-Tsé · Ferimento** e equipe uma arma branca. Use o veneno e escolha **Aplicar em uma arma**.
2. No turno seguinte, ataque o Gorou com essa arma, cause dano e passe o turno.

**Deve acontecer:** O dano envenena o Gorou. No fim do turno, o chat pede a resistência dele. Se falhar, ele fica sem ação no turno seguinte.

- [ ] Certo

### Aburame trata (v2)

1. Com o Gorou envenenado, use a **Absorção de Venenos**.
2. No turno seguinte, clique em **Continuar o tratamento**.

**Deve acontecer:** A janela mostra só quem está envenenado. O chat mostra uma barra até 10 sucessos. Continuar não gasta Chakra.

- [ ] Certo

## Com jogador

### Dois computadores (j1)

1. Com um jogador em janela anônima, faça um golpe comum e use um consumível no Gorou.

**Deve acontecer:** O jogador consegue rolar, aplicar o dano e usar o item sem ajuda do Narrador.

- [ ] Certo

## Impressões de uso

- Os consumíveis nas manobras ficaram como você imaginou?
- Como foi a partida com o amigo? Que jutsus vocês usaram?
