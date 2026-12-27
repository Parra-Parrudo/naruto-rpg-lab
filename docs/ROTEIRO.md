# Roteiro de testes no Forge

Versão testada: **0.9.18.0**. Quinta rodada, com os jutsus atualizados pelo livro. Use só os personagens fictícios da pasta `fichas-de-teste`.

Em caso de erro, tire uma foto da tela. Se conseguir, aperte F12, abra a aba **Console** e fotografe as linhas vermelhas.

## Atualização

### Atualizar o sistema (u1)

1. Publique a versão 0.9.18.0 no GitHub, seguindo o arquivo **1_COMO_PUBLICAR.txt**.
2. No Bazaar do Forge, atualize só o **naruto-rpg-lab** e abra o mundo LAB Naruto.

**Deve acontecer:** Aparece a janela **Atualizar jutsus**.

- [ ] Certo

### Atualizar os jutsus do mundo (u2)

1. Na janela, clique em **Sim**.
2. Espere o aviso de que terminou. Pode levar um ou dois minutos.
3. Recarregue a página com F5.

**Deve acontecer:** Um aviso mostra quantos itens entraram, sem mensagem vermelha. Depois do F5, a janela não aparece de novo.

- [ ] Certo

### Fichas antigas (u3)

1. Abra a ficha da Aiko.

**Deve acontecer:** A ficha abre normalmente, com os mesmos valores de antes.

- [ ] Certo

## Criador: os três jogadores

### Nara, Ninjutsu (c1)

1. Crie um Nara com Focus 4, Apresamento 2 e Arremesso 2. Se faltar ponto, use os Pontos de Bônus.
2. Escolha Kage Mane, Shadow Hand e Kage Nui.

**Deve acontecer:** Custam 2, 2 e 3: total de 7. A Shadow Possession Shuriken também aparece na lista de todos os jutsus.

- [ ] Certo

### Uzumaki, Fuinjutsu (c2)

1. Crie um Uzumaki com Focus 4.
2. Mostre todos os jutsus e procure **Seal**.
3. Compre Basic Sealing e olhe de novo a Barrier Seal.

**Deve acontecer:** Basic Sealing custa 1. A Barrier Seal só libera depois dela e custa 2.

- [ ] Certo

### Aburame, Ninjutsu (c3)

1. Crie um Aburame com Focus 4.
2. Mostre todos os jutsus e procure **Kikkai**.

**Deve acontecer:** Os jutsus do clã aparecem, e os que você ainda não pode comprar dizem em português o que falta.

- [ ] Certo

### Quem não é do clã (c4)

1. Crie um ninja sem clã, de Ninjutsu, com Focus 3 e Apresamento 2.
2. Procure **Shadow Imitation**. Depois, procure **Uzumaki Sealing Chain**.

**Deve acontecer:** A Shadow Imitation pode ser comprada por 3. A corrente Uzumaki não pode, e a lista diz que falta o clã.

- [ ] Certo

## Jogar

### Usar um jutsu atualizado (j1)

1. Termine um dos personagens e abra a ficha.
2. Abra o texto de um jutsu da Expansão e use-o em uma rolagem.

**Deve acontecer:** O texto mostra a página do livro, e a rolagem funciona.

- [ ] Certo

## Impressões de uso

- Algum jutsu está com texto, preço ou requisito estranho?
- Como foi o teste com o seu amigo? Que jutsus vocês usaram?
