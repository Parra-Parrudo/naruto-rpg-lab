# Roteiro de testes no Forge

Versão testada: **0.9.17.7**. Terceira rodada, com o que mudou desde a 0.9.17.6. Use só os personagens fictícios da pasta `fichas-de-teste`.

Os testes com jogador precisam de um segundo navegador ou de uma janela anônima. Em caso de erro, tire uma foto da tela. Se conseguir, aperte F12, abra a aba **Console** e fotografe as linhas vermelhas.

## Atualização

### Atualizar o sistema (u1)

1. Publique a versão 0.9.17.7 no GitHub, seguindo o arquivo **1_COMO_PUBLICAR.txt**.
2. No Bazaar do Forge, atualize só o **naruto-rpg-lab** e abra o mundo LAB Naruto.

**Deve acontecer:** O mundo abre sem mensagem vermelha.

- [ ] Certo

## Ficha importada, como Narrador

### Prévia nova (f1)

1. Apague todas as Aikos e importe **1_Aiko.json**.
2. Leia a prévia e confirme.

**Deve acontecer:** A prévia tem faixa laranja, níveis em bolinhas e quantidades, como **Kunai × 10**.

- [ ] Certo

### Atualizar a Aiko (f5)

1. Na ficha da Aiko, suba Força para 3. Em Recursos, adicione 10 de XP.
2. No menu do topo da ficha, clique em **Importar Meu Personagem** e escolha **3_Aiko_atualizada.json**.
3. Confirme e leia a janela final.

**Deve acontecer:** Soco passa de 0 para 1, Força fica 3 e os 10 de XP continuam. **Este é o teste mais importante.**

- [ ] Certo

### Importar outra ficha em seguida (f7)

1. Sem recarregar a página, importe **2_Aiko_homonima.json**.

**Deve acontecer:** A segunda Aiko é criada normalmente.

- [ ] Certo

## Criador de Personagens

### Clã com Antecedentes travados (k1)

1. Abra o Criador e escolha o clã **Aburame**.
2. Avance até Técnicas & Antecedentes.
3. Volte, troque para **Yuki** e olhe de novo.

**Deve acontecer:** Aburame: Clã Notável 3 e Mascote 2 travados, com o motivo embaixo. Yuki: Clã Notável 4 travado e um aviso de que faltam Afinidade Água 1 e Vento 1.

- [ ] Certo

### Limite de Pontos de Jutsu (k2)

1. Monte um **Kaguya** com estilo Combate Armado.
2. Em Jutsus, vá escolhendo até acabar os pontos.

**Deve acontecer:** Nunca passa de 7. O que custa mais do que resta some da lista.

- [ ] Certo

### Mostrar e ordenar (k3)

1. Na mesma etapa, teste as opções de mostrar e de ordenar.

**Deve acontecer:** A lista muda conforme a opção e não volta para o topo da página a cada clique.

- [ ] Certo

### Terminar o personagem (k4)

1. Vá até o fim e clique em **Criar Personagem**.

**Deve acontecer:** A ficha é criada com tudo o que você escolheu.

- [ ] Certo

## Item

### Manobras básicas (x2)

1. Em uma ficha com Arremesso 1, clique uma vez em **Adicionar Manobras Básicas**.

**Deve acontecer:** Um aviso lista o que entrou. Arremesso entra no primeiro clique, e nada entra de Técnicas zeradas.

- [ ] Certo

## Impressões de uso

- O que ainda incomoda no visual do Criador ou da prévia?
- Que clãs e estilos seus jogadores querem usar?
