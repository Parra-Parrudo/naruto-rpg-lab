# Roteiro de testes no Forge

Versão testada: **0.9.18.2**. Sétima rodada, com Chakra automático e a nova forma de prender. Use só os personagens fictícios da pasta `fichas-de-teste`.

Em caso de erro, tire uma foto da tela. Se conseguir, aperte F12, abra a aba **Console** e fotografe as linhas vermelhas.

## Atualização

### Atualizar o sistema (u1)

1. Publique a versão 0.9.18.2 no GitHub, seguindo o arquivo **1_COMO_PUBLICAR.txt**.
2. No Bazaar do Forge, atualize só o **naruto-rpg-lab** e abra o mundo LAB Naruto.

**Deve acontecer:** O mundo abre sem mensagem vermelha.

- [ ] Certo

### Chakra Expandido (e1)

1. Abra a ficha do Uzumaki que tem Chakra Expandido.
2. Se você já tinha somado os 3 à mão no máximo, tire esses 3 na aba Recursos.

**Deve acontecer:** O máximo de Chakra no topo da ficha mostra 3 a mais que o valor base.

- [ ] Certo

## Chakra

### Pagar sozinho (p1)

1. Em um combate, escolha um jutsu que custe Chakra e revele a carta.

**Deve acontecer:** O Chakra desce na ficha sozinho. O cartão do chat mostra quanto foi gasto, com botões **−** e **+** que mudam a ficha.

- [ ] Certo

### Sem Chakra (p2)

1. Deixe o ninja com 0 de Chakra e tente escolher um jutsu pago.

**Deve acontecer:** O jutsu aparece bloqueado e não pode ser escolhido.

- [ ] Certo

## Prender e escapar

### Kage Mane (n1)

1. Ponha o Nara e o Gorou no mapa, a 2 hexágonos. Use o Kage Mane.
2. Na janela, arraste pela faixa laranja e mexa no mapa atrás dela.
3. Marque o Gorou e confirme.

**Deve acontecer:** A distância já vem preenchida. O Gorou fica preso e recebe o ícone de Apresado.

- [ ] Certo

### Continuar ou soltar (n2)

1. Passe o turno e faça o Gorou tentar escapar.
2. No turno novo, clique em **Selecionar Manobra** para o Nara.

**Deve acontecer:** Antes das cartas, o sistema pergunta: continuar prendendo ou soltar. O Gorou espera essa decisão.

- [ ] Certo

### Correntes e insetos (c1)

1. Prenda o Gorou com as correntes e passe o turno. Escolha **Continuar prendendo**.
2. Repita com os insetos.

**Deve acontecer:** Gasta 1 Chakra, e essa é a ação do turno. Se soltar, a mesma carta pode ser usada de novo, desde o início.

- [ ] Certo

### Dados na tela (d1)

1. Com o módulo Dice So Nice ligado, use as correntes no Gorou.

**Deve acontecer:** Os dados dos dois ninjas rolam, um de cada vez, e o resultado aparece depois.

- [ ] Certo

### Com jogador (j1)

1. Repita o teste das correntes com um jogador em janela anônima.

**Deve acontecer:** O jogador faz tudo sozinho. O Chakra dele desce e ele não vê os botões do Gorou.

- [ ] Certo

## Impressões de uso

- Os textos novos estão claros? Qual ainda confunde?
- Como foi a partida com o amigo? Que jutsus vocês usaram?
