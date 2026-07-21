# PRD — Criador de Personagens & Ferramentas de Mestre para D&D 5e

**Status:** Rascunho para revisão
**Dono do produto:** Você
**Última atualização:** 21 de julho de 2026

---

## 1. Problema

Jogadores de D&D 5e perdem tempo e cometem erros ao criar personagens manualmente (cálculos de modificador, proficiência, PV, CA), e mestres não têm visibilidade do estado do grupo durante a sessão — precisam interromper o jogo para perguntar PV, CA ou perícias de cada jogador. Isso quebra o ritmo da mesa e sobrecarrega o mestre com trabalho administrativo que poderia ser automatizado.

Hoje existe uma ferramenta funcional de criação de personagem (wizard completo com cálculo automático), mas ela roda apenas localmente, sem persistência, sem compartilhamento entre jogador e mestre, e sem nenhuma ferramenta voltada à condução da sessão pelo mestre.

**Quem sente essa dor:** mestres de RPG (a dor mais aguda — administram várias fichas ao mesmo tempo, em tempo real, sob pressão) e jogadores de forma secundária (querem criar personagem rápido e não perder o progresso).

## 2. Objetivo do produto

Evoluir a ferramenta de um criador de personagem local e isolado para uma suíte leve de apoio à mesa de D&D 5e: criar → salvar → compartilhar → visualizar em tempo real durante a sessão, com ferramentas de apoio ao mestre (balanceamento de encontro, geração de NPC).

## 3. Público-alvo

- **Público primário:** mestres e jogadores de D&D 5e em mesas próprias (uso pessoal validado primeiro).
- **Público secundário (a partir da Fase 2):** outros mestres e grupos fora do seu círculo — o produto deve ser utilizável por estranhos sem onboarding manual seu.
- **Não é o público-alvo:** jogadores de outros sistemas (Pathfinder, Tormenta etc.) nesta versão; mestres que já usam plataformas completas (Roll20, Foundry) buscando substituí-las por completo — este produto é um complemento leve, não um VTT.

## 4. Metas (por fase, ver seção 8)

1. Reduzir o tempo de criação de um personagem funcional de ~30-40 min (manual) para menos de 10 min guiado.
2. Eliminar perguntas de "quanto de PV/CA você tem?" durante a sessão, dando ao mestre uma visão consolidada da mesa.
3. Permitir que um personagem sobreviva entre dispositivos e sessões sem exigir conta de usuário no primeiro momento (fricção mínima de adoção).
4. Tornar o produto usável por mestres fora do seu círculo social sem suporte manual — interface autoexplicativa, sem necessidade de tutorial.

## 5. Não-objetivos (por ora)

- **Não é um VTT (virtual tabletop):** sem mapa, sem tokens, sem grid de combate visual. Resolve gestão de ficha e informação, não simulação de tabuleiro.
- **Multiclasse, feats, subclasses e níveis acima do 1:** fora do escopo do criador de personagem por enquanto — aumenta muito a complexidade de dados e regras; hipótese a revisitar depois que o fluxo básico estiver validado com uso real.
- **Suporte a outros sistemas de RPG:** o modelo de dados é 100% D&D 5e SRD; generalizar para outros sistemas exigiria reescrever a camada de regras — não vale o esforço até validar a demanda no 5e.
- **Chat ou comunicação em tempo real entre jogadores:** grupos já usam Discord/WhatsApp para isso; duplicar não agrega valor.
- **Monetização/planos pagos:** fora de escopo nesta fase — o objetivo agora é validar uso, não receita.

## 6. Personas e histórias de usuário

### Persona: Jogador (Ana)
Cria personagens ocasionalmente, quer algo rápido e sem erro de conta, e quer que o personagem não suma se ela trocar de celular.

- Como jogadora, quero criar um personagem guiado passo a passo, para não errar cálculos de atributo, PV ou CA.
- Como jogadora, quero salvar meu personagem com um link, para acessá-lo de qualquer dispositivo sem criar conta.
- Como jogadora, quero entrar em uma mesa com um código que o mestre me passou, para meu personagem aparecer automaticamente no painel dele.
- Como jogadora, quero atualizar meu PV atual durante o combate, para o mestre ver em tempo real sem eu precisar avisar por voz.

### Persona: Mestre (Rafael)
Conduz uma mesa semanal de 4-5 jogadores, quer menos trabalho administrativo durante a sessão e mais tempo de preparo eficiente.

- Como mestre, quero ver PV, CA, iniciativa e percepção passiva de todos os jogadores em uma tela só, para não interromper a narrativa perguntando.
- Como mestre, quero um rastreador de iniciativa que ordene a mesa automaticamente, para conduzir o combate sem planilha externa.
- Como mestre, quero registrar itens e quem os carrega, para não depender da memória do grupo sobre loot.
- Como mestre, quero saber se um encontro está balanceado antes da sessão, para não montar um combate fácil demais ou letal por acidente.
- Como mestre, quero gerar um NPC rápido com nome, traços e motivação, para responder à improvisação dos jogadores sem travar a cena.
- Como mestre, quero criar uma mesa e compartilhar um código com meu grupo, sem exigir que ninguém crie conta, para reduzir a fricção de adoção.

## 7. Requisitos por fase

> Fases seguem a ordem de dependência de infraestrutura: cada fase usa a base construída na anterior.

---

### Fase 0 — Criador de Personagem (✅ já construído)
Wizard completo (raça, classe, antecedente, atributos, perícias, equipamento, magias, ficha final), 100% client-side, sem persistência.

**Status:** concluído, é a base para as fases seguintes.

---

### Fase 1 — Persistência e Compartilhamento

**Objetivo:** o personagem sobrevive entre sessões e dispositivos sem exigir conta.

**P0 — Deve ter:**
- [ ] Ao finalizar a ficha, o app salva o personagem no banco e gera um link único (`/personagem/:id`)
- [ ] Abrir o link em qualquer dispositivo carrega o personagem salvo, com todos os campos preenchidos
- [ ] Editar um campo (ex: PV atual) persiste a mudança automaticamente (sem botão "salvar" manual)
- [ ] Dado que o link nunca foi aberto antes, quando o usuário acessa, então vê o personagem correto (sem exigir login)

**P1 — Bom ter:**
- [ ] Botão "duplicar personagem" para criar variações rapidamente
- [ ] Aviso visual de "salvo" / "salvando..." para dar confiança de que os dados persistiram

**P2 — Considerar no futuro:**
- [ ] Conta de usuário opcional para agrupar múltiplos personagens em uma "biblioteca" pessoal
- [ ] Exclusão de personagem pelo próprio dono (hoje, sem conta, qualquer um com o link pode editar — ver Questões Abertas)

**Considerações técnicas:** Supabase (Postgres + API REST automática) + Vercel para hospedagem estática. Tabela `characters` com todos os campos da ficha em colunas ou JSON.

---

### Fase 2 — Painel do Mestre

**Objetivo:** o mestre vê o estado de toda a mesa em uma tela, ao vivo.

**P0 — Deve ter:**
- [ ] Mestre gera um código de mesa (ex: `ABC123`)
- [ ] Jogador informa o código ao salvar o personagem, associando-o à mesa
- [ ] Painel do mestre lista todos os personagens da mesa com PV atual/máximo, CA, iniciativa e percepção passiva
- [ ] Mestre pode aplicar dano/cura direto no painel (atualiza o PV do personagem em tempo real)
- [ ] Rastreador de iniciativa: mestre insere a iniciativa rolada de cada participante (incluindo NPCs/monstros avulsos) e o painel ordena automaticamente, com indicador de turno atual
- [ ] Dado que um jogador atualiza seu PV pela própria ficha, quando o mestre está com o painel aberto, então o valor atualiza sem precisar recarregar a página

**P1 — Bom ter:**
- [ ] Registro de posses/loot da mesa (item, portador, valor, notas) — visível e editável por todos os participantes da mesa
- [ ] Indicador visual de condições ativas (envenenado, atordoado, etc.) por personagem

**P2 — Considerar no futuro:**
- [ ] Histórico de combates (log de dano/cura aplicado por sessão)
- [ ] Permissões diferenciadas (jogador só edita o próprio personagem, mestre edita tudo)

**Considerações técnicas:** exige atualização em tempo real entre clientes — usar Supabase Realtime (subscriptions sobre a tabela `characters`/`tables`) em vez de polling manual. Introduz o conceito de `tables` (mesas) como entidade própria, com relação 1:N para `characters`.

**Dependência:** Fase 1 completa (persistência já precisa existir antes de agrupar personagens em mesas).

---

### Fase 3 — Ferramentas Independentes do Mestre

**Objetivo:** reduzir trabalho de preparo de sessão. Estas duas features não dependem de mesa nem de conta — podem ser construídas e lançadas a qualquer momento, inclusive em paralelo às fases acima.

**Calculadora de Balanceamento de Encontro — P0:**
- [ ] Mestre informa nível médio e número de PCs
- [ ] Mestre adiciona monstros de uma lista pré-carregada (dados SRD: nome, CR, XP)
- [ ] Sistema calcula orçamento de XP ajustado (conforme regras oficiais de multiplicador por número de inimigos) e classifica o encontro: Fácil / Médio / Difícil / Mortal
- [ ] Dado um encontro com XP ajustado acima do limite "Mortal" da mesa, quando calculado, então o sistema exibe alerta visual claro

**Gerador Rápido de NPC — P0:**
- [ ] Botão "gerar" sorteia nome, 1-2 traços de personalidade e uma motivação/segredo
- [ ] Histórico local dos últimos NPCs gerados na sessão atual, para reuso
- [ ] Opção de regenerar apenas um campo (ex: só o nome) mantendo o resto

**P1 — Bom ter (ambas as ferramentas):**
- [ ] Filtro por ambiente/tipo de monstro na calculadora (ex: só monstros de floresta)
- [ ] Filtro por profissão/papel social no gerador de NPC (taverneiro, guarda, nobre)

**Considerações técnicas:** dados 100% estáticos (embutidos no código), sem necessidade de banco. Atenção a licenciamento: usar apenas conteúdo do SRD 5e sob licença aberta (OGL/ORC) — não reproduzir texto de manuais protegidos (Manual do Jogador, Manual dos Monstros) além do que o SRD permite.

---

## 8. Fases e ordem sugerida

| Fase | Entrega | Depende de |
|---|---|---|
| 0 | Criador de personagem local | — (concluído) |
| 1 | Persistência + link de compartilhamento | Fase 0 |
| 2 | Painel do Mestre (mesa, PV ao vivo, iniciativa, loot) | Fase 1 |
| 3 | Calculadora de encontro + Gerador de NPC | Nenhuma (paralelizável a qualquer momento) |

Como você indicou que não há prazo, a Fase 3 pode ser intercalada com as Fases 1-2 conforme a vontade — são independentes tecnicamente, então não há motivo para bloqueá-las esperando a infra de mesa ficar pronta, a não ser preferência pessoal de foco.

## 9. Métricas de sucesso

Como o produto ainda não tem usuários, as metas abaixo são hipóteses a validar após cada fase, não números vindos de dados históricos.

**Indicadores de curto prazo (validar em 2-4 semanas de uso real, incluindo grupos externos):**
- Taxa de conclusão do wizard de criação (chegar até a Ficha Final sem abandonar): meta 80%+
- Tempo médio de criação de personagem: meta abaixo de 10 minutos
- % de personagens salvos que são reabertos ao menos uma vez depois (prova de que a persistência resolve a dor): meta 60%+
- % de mestres que, após criar uma mesa, têm pelo menos 2 jogadores associados a ela: meta 50%+ (indica que o compartilhamento do código funciona na prática)

**Indicadores de médio prazo (1-3 meses):**
- Mesas que retornam para uma segunda sessão usando o Painel do Mestre (retenção de uso real, não só teste único)
- Uso orgânico fora do seu círculo (alguém que você não convidou diretamente começou a usar) — sinal de que o produto é autoexplicativo o suficiente para o público secundário

## 10. Questões em aberto

- **[Produto] Controle de edição sem conta:** na Fase 1, qualquer pessoa com o link de um personagem pode editá-lo — isso é aceitável para o público próximo, mas pode gerar abuso quando abrirmos para estranhos (Fase 2 em diante). Precisa de decisão antes da Fase 2: token de edição separado do link de visualização? Senha simples por mesa?
- **[Produto] Encerramento de mesa:** o que acontece com uma mesa/personagens depois que a campanha acaba? Arquivar, deletar após X meses de inatividade, ou manter para sempre? Afeta custo de armazenamento a longo prazo.
- **[Técnico] Limites do plano gratuito do Supabase:** qual o volume estimado de mesas/personagens antes de precisar migrar para um plano pago? Vale revisitar quando o uso externo começar a crescer.
- **[Legal] Conteúdo SRD:** confirmar que todos os nomes de magias, monstros e traços usados (inclusive os já presentes no criador de personagem) estão dentro do que o SRD 5e permite reproduzir livremente, antes de abrir para público externo.
- **[Produto] Nome e identidade do produto:** ainda não decidido — vale definir antes de divulgar para fora do seu círculo, já que isso facilita feedback e boca a boca.

## 11. Fora deste documento

Este PRD cobre o *o quê* e o *por quê*. Decisões de *como* (schema exato de tabelas, componentes de UI, bibliotecas específicas) ficam para um documento técnico de acompanhamento por fase, a ser feito imediatamente antes de começar a construir cada uma.
