Essa identidade combina com uma UI de fantasia medieval contemporânea: atmosfera de grimório, mas com estrutura limpa de aplicativo. O erro seria transformar toda a interface em pergaminho, ornamentos e fonte gótica; isso ficaria temático, porém cansativo de usar.

## Direção visual recomendada

### Estrutura principal

Use uma interface predominantemente escura:

- Fundo geral (Ink Black): #051414
- Superfícies e cards (Carbon Black): #10201C
- Borda (Hunter Green): #4C5F45
- Texto principal (Lemon Chiffon): #E5E7BC
- Texto secundário (Tan): #D9B384
- Muted Olive #91B874: ações principais, progresso e destaques
- Azul-safira #2E5FA3 (fundo) / #6FA0E0 (texto): elementos mágicos, narrativos ou sociais
- Pine Teal #304F3D: campanhas, mistério e áreas especiais
- Reddish Brown #8C5039: perigo, dano, exclusão e alertas
- Muted Olive #AAB16D: cura, sucesso, disponibilidade e status positivos

O Muted Olive (#91B874) deve ser o CTA principal. O Reddish Brown não deve ser usado como cor comum de botão, porque o usuário o interpreta como erro ou ação destrutiva. O azul-safira tem duas variantes propositais: o tom mais escuro (#2E5FA3) funciona como fundo de badge/chip, mas falha contraste como texto — para texto sobre fundo escuro, use a variante clara (#6FA0E0). Não há cor azul/roxa entre os tons naturais desta paleta; o azul-safira foi mantido de propósito para diferenciar o acento "mágico" do verde usado como cor de ação.

### Tipografia

**Schmaltzy**

- Logo
- Títulos de páginas
- Nome de campanhas
- Capítulos e eventos narrativos
- Números decorativos grandes

**DM Sans**

- Menus
- Botões
- Formulários
- Fichas
- Estatísticas
- Textos longos
- Mensagens e descrições

Não use Schmaltzy em textos pequenos, tabelas, inventário ou atributos. Ela funciona como voz da marca, não como fonte operacional.

### Layout para desktop

Uma estrutura eficiente seria:

```
┌─────────────────────────────────────────────────────────────┐
│ Logo       Busca                       Notificações  Perfil  │
├───────────┬─────────────────────────────────────────────────┤
│ Início    │ Título da campanha                              │
│ Campanhas │                                                 │
│ Personagem│ Conteúdo principal                              │
│ Sessões   │ cards, fichas, mapas e atividades               │
│ Compêndio │                                                 │
│ Comunidade│                                                 │
└───────────┴─────────────────────────────────────────────────┘
```

A navegação lateral pode ter ícones simples e nomes explícitos. Ornamentos medievais devem aparecer apenas em:

- Cantos de páginas
- Cabeçalhos
- Divisores
- Modais importantes
- Tela de carregamento
- Tela inicial de campanha

### Tela inicial

A home deveria responder imediatamente:

- Qual é minha próxima sessão?
- Em qual campanha estou?
- O que aconteceu recentemente?
- Qual ação devo executar agora?

Exemplo:

```
Boa noite, Bruno

[ Continuar campanha: Ecos do Subterrâneo ]
Próxima sessão: sábado, 20h
Mestre: Rafael • 5 jogadores

[Meus personagens] [Próximas sessões] [Convites]

Atividade recente
• Elias recebeu 300 XP
• Uma nova anotação foi adicionada à campanha
• O mestre revelou uma nova localização
```

### Cards

Cards podem ter:

- Fundo carvão
- Borda discreta em cinza
- Pequeno detalhe laranja no topo ou na lateral
- Ícone ou ilustração
- Título em DM Sans semibold
- Nome narrativo em Schmaltzy, quando apropriado

Não coloque molduras ornamentais completas em todos os cards. Isso criaria excesso de ruído visual.

### Ficha de personagem

Para uma aplicação de RPG, a ficha deve ser funcional antes de ser bonita:

```
Padre Elias                         Nível 3
Clérigo • Domínio da Luz

[ 24/28 PV ] [ CA 18 ] [ Iniciativa +1 ] [ Deslocamento 9 m ]

FOR 10  DES 12  CON 14  INT 13  SAB 16  CAR 10

[ Ações ] [ Magias ] [ Inventário ] [ História ] [ Anotações ]
```

Recomendações:

- Pontos de vida com barra clara e número visível
- Magias organizadas por círculo
- Espaços de magia marcados por seletores grandes
- Botão de rolagem ao lado de cada ataque
- Condições ativas sempre visíveis
- Ações mais usadas fixadas
- Histórico das últimas rolagens
- Modo "durante a sessão", reduzindo informações secundárias

### Dois modos de uso

Uma excelente decisão de UX seria separar:

**Modo preparação**

Para editar:

- História
- Magias preparadas
- Inventário
- Anotações
- Progressão
- Configurações

**Modo sessão**

Para usar rapidamente:

- PV
- CA
- Testes
- Salvaguardas
- Ataques
- Magias preparadas
- Condições
- Rolagens

Durante o jogo, o usuário não deve precisar atravessar quatro telas para realizar um ataque.

### Mobile

No celular, use navegação inferior:

```
Início | Campanhas | Jogar | Compêndio | Perfil
```

O botão central Jogar pode abrir:

- Ficha atual
- Rolagem de dados
- Sessão ativa
- Anotações rápidas

A ficha pode usar uma barra inferior contextual:

```
[Ações] [Magias] [Dados] [PV]
```

Todos os alvos de toque devem ser grandes. RPG costuma ser usado em mesa, com pouca luz e atenção dividida.

### Microinterações

A identidade permite animações discretas:

- Dado girando ao realizar uma rolagem
- Brilho suave em resultados críticos
- Pulso vermelho em falha crítica
- Partículas muito leves em ações mágicas
- Transição semelhante a páginas para conteúdo narrativo
- Som opcional, nunca obrigatório

Evite animações longas. Uma rolagem deve mostrar o resultado rapidamente, especialmente em combate.

### Estilo dos componentes

**Botão principal**

Fundo laranja, texto escuro ou marfim, cantos levemente arredondados.

**Botão secundário**

Fundo transparente, borda clara.

**Botão destrutivo**

Vermelho, usado apenas para excluir, abandonar ou confirmar dano crítico.

**Inputs**

Fundo carvão, borda cinza e foco laranja. Não use textura de pergaminho dentro de campos de formulário.

**Modais narrativos**

Podem usar fundo marfim, ornamento de canto e título em Schmaltzy. Funcionam bem para cartas, profecias, missões e revelações do mestre.

### Direção ideal

Eu adotaria esta proporção:

- 80% aplicação moderna e legível
- 15% ambientação medieval
- 5% efeitos mágicos e ornamentação

Visualmente, pense em algo entre um dashboard moderno, uma ficha premium de RPG e um grimório digital. A identidade que você mostrou é forte para branding, capas e momentos narrativos; a parte operacional deve permanecer simples, rápida e previsível.
