# Roteiro de testes no Forge

Versão testada: **0.9.19.0**, só para o Foundry 14. Décima segunda rodada. Use só personagens fictícios, em um mundo novo.

Em caso de erro, tire uma foto da tela. Se conseguir, aperte F12, abra a aba **Console** e fotografe as linhas vermelhas.

## Instalar sem risco

### Cópia e instalação (u1)

1. No Forge, exporte uma cópia do mundo **LAB Naruto** e guarde no computador.
2. Siga o **1_COMO_PUBLICAR.txt**: publique como **pré-lançamento** e instale pelo endereço que está nele.
3. Crie um mundo novo, **LAB Naruto 14**, e escolha o Foundry 14 só para ele. Não abra os outros mundos no Foundry 14.

**Deve acontecer:** O mundo novo abre sem mensagem vermelha e oferece o conteúdo oficial. Aceite.

- [ ] Certo

## Efeitos

### Ligar e desligar (e1)

1. Crie um ninja com Força 3 e arraste para a ficha os antecedentes **Selo Amaldiçoado** e **Senjutsu**. Abra a aba **Efeitos**.
2. Ligue só o **Selo Nível 1**, feche e abra a ficha. Depois, desligue.

**Deve acontecer:** Os efeitos dos dois aparecem desligados. Ligado, o Selo 1 leva a Força a 4, e ela continua 4 ao reabrir. Desligado, volta a 3.

- [ ] Certo

### Editar um efeito (e2)

1. Crie um efeito na ficha, abra a edição e adicione uma mudança: Força, somar 2. Salve.
2. Abra de novo e apague a mudança.

**Deve acontecer:** A Força sobe 2 ao salvar e volta ao apagar. A linha continua lá quando você reabre a janela.

- [ ] Certo

## Rolagens

### Quem vê o quê (r1)

1. Com o Narrador e dois jogadores (use janelas anônimas), role Furtividade com um jogador nos quatro modos: **Todos**, **Eu e o Narrador**, **Só o Narrador** e **Só eu**.

**Deve acontecer:** O segundo jogador só vê o resultado no modo **Todos**. No modo às cegas, nem quem rolou vê.

- [ ] Certo

### Conta dos dados 1 (r2)

1. Role até sair um 1 junto com algum sucesso.

**Deve acontecer:** O cartão mostra a conta inteira, como **3 sucessos − 2 anulados por dados 1 = 1**.

- [ ] Certo

## Combate

### Arma e alcance (c1)

1. Equipe uma kunai e abra a escolha de manobras. Procure **Arremesso** e **Chakra Ball**.

**Deve acontecer:** Aparece **Arremesso: Kunai** e, nas duas cartas, o alcance em hexágonos.

- [ ] Certo

### Salto (c2)

1. Com um jogador, interrompa um arremesso **antes** de o atacante revelar a carta e abra o salto.
2. No turno seguinte, interrompa **depois** da revelação, sem marcar ninguém como alvo.

**Deve acontecer:** Na primeira vez, a janela diz por que não dá para evitar. Na segunda, mostra **Evitar** com o nome do atacante.

- [ ] Certo

### O que já funcionava (c3)

1. Faça um golpe comum, aplique o dano e desfaça.
2. Use uma Bomba de Fumaça e um veneno na arma. Passe dois turnos.

**Deve acontecer:** Tudo funciona como na versão anterior. O ícone de cego some sozinho.

- [ ] Certo
