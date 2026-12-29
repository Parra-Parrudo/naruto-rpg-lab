# Roteiro de testes no Forge

Versão testada: **0.9.18.3**. Oitava rodada, com dados por botão, quedas, apresamentos e jutsus de clã. Use só os personagens fictícios da pasta `fichas-de-teste`.

Em caso de erro, tire uma foto da tela. Se conseguir, aperte F12, abra a aba **Console** e fotografe as linhas vermelhas.

## Atualização

### Atualizar o sistema (u1)

1. Publique a versão 0.9.18.3 no GitHub, seguindo o arquivo **1_COMO_PUBLICAR.txt**.
2. No Bazaar do Forge, atualize só o **naruto-rpg-lab** e abra o mundo LAB Naruto.

**Deve acontecer:** O mundo abre sem mensagem vermelha.

- [ ] Certo

## Dados por botão

### Clicar para rolar (r1)

1. Use as correntes do Uzumaki no Gorou.
2. Clique em **Rolar** no chat, primeiro pelo Uzumaki e depois pelo Gorou.

**Deve acontecer:** Cada clique rola os dados de um ninja. O resultado da técnica só aparece depois do último.

- [ ] Certo

### Rolagem automática (r2)

1. Em Configurar Definições, abra **Naruto RPG LAB** e mude **Rolagens dos jutsus** para **Tudo automático**.
2. Repita as correntes. Depois volte para **Cada um clica para rolar**.

**Deve acontecer:** No automático, os dados rolam sozinhos, sem botão.

- [ ] Certo

## Queda e apresamento

### Rasteira (q1)

1. Dê o Foot Sweep a um ninja e ponha o Gorou no hexágono ao lado.
2. Escolha para o Gorou uma carta mais lenta que a rasteira. Use a rasteira e cause dano.
3. Repita com o Gorou agindo **antes** da rasteira.

**Deve acontecer:** Na primeira vez, o Gorou perde a ação do turno. Na segunda, a próxima carta dele fica com 2 a menos de Velocidade, só uma vez.

- [ ] Certo

### Bear Hug (a1)

1. Ponha o ninja no mesmo hexágono do Gorou. Use o Bear Hug e cause dano.
2. Passe o turno, faça o Gorou tentar escapar e escolha **Continuar prendendo**.

**Deve acontecer:** O Gorou fica preso. No turno novo, o Bear Hug rola dano outra vez, até o limite de turnos do Apresamento.

- [ ] Certo

## Jutsus dos clãs

### Nara: mão de sombra (n1)

1. Prenda o Gorou com o Kage Mane e passe o turno. Escolha **Continuar prendendo**.
2. Use o **Shadow Hand** no mesmo alvo.

**Deve acontecer:** O Kage Mane continua e a mão de sombra causa dano. No fim do turno, o Gorou tenta escapar de cada um.

- [ ] Certo

### Nara: lâmina na sombra (n2)

1. Use o **Kagemane Shuriken**. Escolha o Gorou e marque que a lâmina está na mão.
2. Clique em **Conferir a mira** e confirme.
3. No turno seguinte, solte o Gorou e repita. Desta vez, mova o Gorou antes de conferir a mira.

**Deve acontecer:** Na primeira vez, gasta 2 Chakra e prende. Na segunda, o sistema avisa que ele saiu do lugar e sugere cancelar, sem gastar.

- [ ] Certo

### Uzumaki: Correntes Adamantinas (z1)

1. Ponha dois adversários no combate e lance as correntes nos dois.
2. Passe o turno e continue prendendo.

**Deve acontecer:** Gasta 3 Chakra e mais 1 pelo segundo alvo. Para continuar, gasta só 1 pelos dois.

- [ ] Certo

### Aburame: absorver veneno (b1)

1. Use a **Absorção de Venenos** em outro ninja.
2. No turno seguinte, use a mesma carta de novo.

**Deve acontecer:** O alvo perde 1 de Saúde só na primeira vez. No segundo turno, os sucessos se somam e não gasta Chakra.

- [ ] Certo

## Com jogador

### Dois computadores (j1)

1. Abra um jogador em janela anônima, com o Uzumaki.
2. Use as correntes no Gorou.

**Deve acontecer:** O jogador vê só o botão de rolar do Uzumaki. O do Gorou aparece para o Narrador.

- [ ] Certo

## Impressões de uso

- Rolar por botão ficou bom ou deixou o combate lento?
- Como foi a partida com o amigo? Que jutsus vocês usaram?
