# Roteiro de testes no Forge

Versão testada: **0.9.17.5**. Use um mundo novo e só os personagens fictícios da pasta `fichas-de-teste`.

Os testes com jogador precisam de um segundo navegador ou de uma janela anônima. Em caso de erro, tire uma foto da tela. Se conseguir, aperte F12, abra a aba **Console** e fotografe as linhas vermelhas.

## Instalação

### Instalar o sistema (i1)

Siga a seção **Instalar no Forge** do [README](../README.md).

**Deve acontecer:** O sistema “Naruto RPG LAB • Etapa 4” aparece na lista, e o Naruto RPG antigo continua lá.

- [ ] Certo

### Criar o mundo novo (i2)

1. Crie um mundo chamado **LAB Naruto**.
2. Escolha o sistema **Naruto RPG LAB • Etapa 4**. A versão do Foundry precisa ser a 13.
3. Entre como Narrador (Gamemaster).

**Deve acontecer:** O mundo abre sem mensagem vermelha.

- [ ] Certo

### Importar o conteúdo oficial (i3)

1. Aceite a pergunta que aparece ao entrar. Se ela não aparecer, use o botão **Conteúdo Oficial** na aba Itens.
2. Espere o aviso final e abra a pasta **Jutsus**.

**Deve acontecer:** Aparece “Conteúdo oficial importado”. Anote o número de itens e se houve erro.

- [ ] Certo

## Importar fichas, como Narrador

### Importar a Aiko (f1)

1. Na aba Atores, clique em **Importar Personagens** e escolha **1_Aiko.json**.
2. Leia a prévia e clique em **criar**.

**Deve acontecer:** A prévia está em português: Chakra 4/4, Fogo 3, 100 ryō. A ficha tem 10 kunais e uma máscara de gás.

- [ ] Certo

### Personagem com o mesmo nome (f2)

1. Importe **2_Aiko_homonima.json**, leia a prévia e clique em **Cancelar**.
2. Importe de novo e, desta vez, clique em **criar**.

**Deve acontecer:** A prévia avisa que há outra Aiko. Cancelar não cria nada. No fim existem duas Aikos separadas.

- [ ] Certo

### Ficha inválida (f3)

1. Importe **4_Ficha_invalida.json**.

**Deve acontecer:** A ficha é recusada com a mensagem “Distribua exatamente os pontos comprados de Afinidade entre os elementos”.

- [ ] Certo

### Preparar a campanha da Aiko (f4)

1. Abra a **primeira** Aiko que você importou.
2. Em Características, suba Força de 1 para 3.
3. Em Recursos, adicione 10 de XP e mude o dinheiro para 13 ryō.
4. Em Biografia, escreva uma frase e salve.
5. Feche e abra a ficha.

**Deve acontecer:** Tudo o que você mudou continua lá.

- [ ] Certo

### Atualizar sem perder nada (f5)

1. Com essa Aiko aberta, use o menu do topo da janela da ficha e clique em **Importar Meu Personagem**.
2. Escolha **3_Aiko_atualizada.json** e leia a prévia.
3. Clique em **atualizar**.

**Deve acontecer:** O navegador baixa um backup. A prévia diz que Força fica 3 e Soco muda de 0 para 1. Depois, biografia, 10 de XP e 13 ryō continuam iguais. **Este é o teste mais importante.**

- [ ] Certo

## Usar como jogador

### Criar o jogador (j1)

1. Como Narrador, abra Configurações, depois **User Management** (Usuários), e crie **Jogador Teste** com a função Player.
2. Entre com ele no segundo navegador.

**Deve acontecer:** Os dois ficam conectados ao mesmo tempo.

- [ ] Certo

### Sem permissão para criar (j2)

1. No jogador, abra a aba Atores.

**Deve acontecer:** O jogador não vê o botão Importar Personagens e não consegue criar um personagem no mundo. Anote se o botão Criar Personagem aparece.

- [ ] Certo

### Com permissão para criar (j3)

1. Como Narrador, em Configurações, abra **Configure Permissions** e marque **Create New Actors** para Player.
2. Recarregue a tela do jogador e clique em **Criar Personagem**.

**Deve acontecer:** O Criador abre para o jogador.

- [ ] Certo

### Desconto de Afinidade (j4)

1. No Criador, escolha um nome e o estilo Ninjutsu.
2. Em Técnicas & Antecedentes, compre Focus 3 e Afinidade Elemental 3.
3. Em Jutsus, coloque **Terra 3** no quadro de Afinidades e procure **Stone Barrier**.
4. Troque para Fogo 3 e Terra 0 e olhe de novo.

**Deve acontecer:** Com Terra 3, custa 2 PJ. Com Fogo 3, custa 3 PJ e ainda pode ser comprado.

- [ ] Certo

### Exportar e concluir (j5)

1. Volte para Terra 3, compre Stone Barrier e avance até o fim.
2. Clique em **Exportar NRPG2** e depois em **Criar Personagem**.

**Deve acontecer:** O arquivo é baixado, o personagem é criado e o jogador consegue abri-lo.

- [ ] Certo

### Bloquear a ficha (j6)

1. Como Narrador, abra a ficha do jogador e use **Bloquear Ficha** no menu do topo.
2. No jogador, tente mudar uma característica.
3. Depois desbloqueie.

**Deve acontecer:** Bloqueada, ela não muda. Desbloqueada, volta a mudar.

- [ ] Certo

## Combate com duas pessoas

### Preparar a cena (c1)

1. Importe **5_Raiden_jogador.json** e **6_Gorou_adversario.json**.
2. Clique com o botão direito no Raiden, abra a propriedade (Configure Ownership) e deixe o Jogador Teste como **Owner**.
3. Da pasta Jutsus, arraste **Willow Dance** para a ficha do Raiden. É só para o teste.
4. Crie uma cena, coloque os dois tokens e ative a cena.
5. Selecione os dois e adicione-os ao combate.

**Deve acontecer:** Raiden e Gorou aparecem na aba de combate, nas duas telas.

- [ ] Certo

### Escolher cartas em segredo (c2)

1. Como Narrador, clique em **Iniciar Turno**.
2. O jogador escolhe a **Gian** para o Raiden, no botão do punho.
3. O Narrador escolhe **Soco Forte** para o Gorou.

**Deve acontecer:** Os dois ficam “Pronto”. O Narrador não vê qual carta o jogador escolheu.

- [ ] Certo

### Trocar Gian por Willow e voltar (c3)

1. O jogador troca para Willow Dance e responde **punch**.
2. Abre a escolha de novo e confere a seleção atual.
3. Depois troca de volta para Gian.

**Deve acontecer:** Cada troca é aceita, e a seleção atual mostra sempre a última carta.

- [ ] Certo

### Ordem e interrupção (c4)

1. O Narrador clica em **Iniciar Execução**.
2. Gorou (Velocidade 3) age primeiro. Antes de completar a ação dele, o jogador clica no botão da mão, **Interromper**.

**Deve acontecer:** A vez passa para o Raiden (Velocidade 4), e a janela “Sua Vez!” abre uma única vez para o jogador.

- [ ] Certo

### Cancelar e declarar a Gian (c5)

1. O jogador clica em **Revelar Manobra** e cancela a pergunta de alvos.
2. Clica de novo e responde **1**.

**Deve acontecer:** Cancelar não revela nem encerra a ação. Com 1 alvo, a carta mostra Velocidade 4 e Dano 12.

- [ ] Certo

### Rolar o dano (c6)

1. O jogador marca o Gorou como alvo (cursor sobre o token e tecla T).
2. Clica em **Rolar Manobra** e confere os números antes de rolar.

**Deve acontecer:** A janela traz Inteligência 3, Focus 4, modificador +5 e Absorção do Gorou −3 (a dele é 4, e a Gian ignora 1). Total: 9 dados.

- [ ] Certo

### Voltar para quem foi interrompido (c7)

1. O Narrador clica em **Completar Ação**.

**Deve acontecer:** A vez volta para o Gorou. Quando ele termina, aparece **Próximo Turno**.

- [ ] Certo

### Jogador pula o turno (c8)

1. Comece o próximo turno e escolha as cartas de novo.
2. Na vez do Raiden, o jogador clica em **Pular Turno** e confirma.

**Deve acontecer:** O Raiden fica “Pulado” e o combate continua, sem erro de permissão.

- [ ] Certo

### Efeito Derrubado (c9)

1. No próximo turno, antes das escolhas, clique com o botão direito no token do Raiden e aplique **Derrubado (Knockdown)**.
2. O jogador escolhe a Gian, e o Narrador inicia a execução.

**Deve acontecer:** A Gian aparece com Velocidade 2, e agora o Raiden age antes do Gorou.

- [ ] Certo

### Cartas do Foundry (c10)

1. Na ficha do Raiden, aba Jutsus, o Narrador clica em **Gerar Cartas**.
2. Na fase de seleção, o jogador passa uma carta da mão para a **Mesa de Combate**.

**Deve acontecer:** A manobra fica selecionada no combate. Conte quantos cliques foram necessários.

- [ ] Certo

## Itens e desconexão

### Criar um jutsu à mão (x1)

1. Na aba Itens, crie um item do tipo Jutsu, com descrição e custo de 2 Chakra.
2. Em **Origem do dano**, escolha Atributo + Técnica, Força, Soco, 4, e clique em **Salvar origem**.
3. Feche e abra o item.

**Deve acontecer:** A origem foi salva, e a descrição e o custo continuam lá.

- [ ] Certo

### Mudar quantidade (x2)

1. Na ficha da Aiko, abra a Kunai pelo botão de editar e mude a quantidade para 7.

**Deve acontecer:** A ficha mostra Kunai × 7.

- [ ] Certo

### Queda de conexão (x3)

1. No meio de um combate, recarregue a tela do jogador (F5).

**Deve acontecer:** Ele volta ao combate no mesmo ponto.

- [ ] Certo

## Impressões de uso

- A ficha: algo difícil de achar ou de entender?
- O combate: onde houve cliques demais ou espera?
- O Criador: em que etapa um jogador novo travaria?
- Versão do Foundry e navegador usados
