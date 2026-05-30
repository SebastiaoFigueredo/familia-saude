# Definição do Projeto — App de Acompanhamento de Emagrecimento

## 1. Contexto e motivação

App web responsivo criado para uso pessoal e familiar, com o objetivo de acompanhar e controlar o processo de emagrecimento. A motivação principal é ter uma ferramenta customizada para a família, eliminando a necessidade de pagar assinaturas de apps comerciais. O criador do app está em processo de emagrecimento ativo e usará o app no dia a dia.

---

## 2. Usuários

- **Total:** 6 membros (responsável pelo projeto, cônjuge e filhos)
- **Perfil:** pessoas que já tentaram emagrecer antes, treinam em academia e fazem caminhadas, mas sem conhecimento aprofundado de cálculos nutricionais (calorias, IMC)
- **Privacidade:** nenhuma — todos os membros veem os dados de todos
- **Acesso:** cada membro tem seu próprio perfil com dados individuais

---

## 3. Tela principal (dashboard)

O que cada membro vê ao abrir o app:

- Peso de hoje comparado com o de ontem (subiu ou desceu, e quanto)
- Quanto falta para atingir a meta de peso
- Gráfico de evolução do peso nas últimas semanas
- Resumo da família (visão geral do progresso de todos os membros)
- Mensagem de incentivo ou motivacional do dia

---

## 4. Registro de peso

- **Frequência:** algumas vezes por semana (sem obrigatoriedade diária)
- **Horário:** livre — sem restrição de horário para registro
- **Responsabilidade:** cada membro registra o próprio peso
- **Balança:** cada membro usa a sua própria

> **Nota técnica:** para comparações mais precisas, é recomendado pesar sempre no mesmo horário (preferencialmente pela manhã, em jejum). O app pode exibir essa dica como orientação, sem bloquear registros fora desse horário.

---

## 5. Metas de peso

- Cada membro define a sua própria meta de peso
- O app calcula automaticamente o **peso ideal estimado** com base em:
  - Altura informada no cadastro
  - Peso atual
  - Fórmula de IMC (Índice de Massa Corporal)
- O peso ideal calculado é sugerido como meta padrão, mas **cada membro pode ajustar livremente**
- O app exibe a classificação do IMC atual (abaixo do peso / peso normal / sobrepeso / obesidade)

### Referência de IMC
| IMC | Classificação |
|-----|--------------|
| Abaixo de 18,5 | Abaixo do peso |
| 18,5 – 24,9 | Peso normal |
| 25,0 – 29,9 | Sobrepeso |
| 30,0 ou mais | Obesidade |

---

## 6. Registro de exercícios

- Registro simples, sem detalhamento técnico
- Exemplos de entradas:
  - "Academia hoje"
  - "Caminhada — 30 minutos"
- O app registra o histórico de treinos e exibe consistência ao longo do tempo
- Correlação visual entre dias de treino e evolução do peso (futuro)

---

## 7. Controle de alimentação

- Cada membro registra o que comeu no dia, com estimativa de calorias por refeição
- O app soma o total de calorias consumidas no dia
- Refeições típicas da família (pré-cadastradas no app):

### Banco de alimentos base
Alimentos do dia a dia da família a serem pré-cadastrados com calorias por 100g ou por porção padrão:

| Alimento | Observação |
|----------|-----------|
| Arroz branco | Base diária |
| Feijão carioca/preto | Base diária |
| Frango (filé, peito) | Proteína principal |
| Ovos | Café da manhã / refeições rápidas |
| Carne bovina | Variações (patinho, alcatra, etc.) |
| Peixe | Variações (tilápia, atum, etc.) |
| Salada (folhas, legumes) | Acompanhamento |

> O banco de alimentos pode ser expandido pelos membros ao longo do uso.

### Contexto de refeições
- Maioria come em casa (almoço e jantar)
- Minoria come fora no trabalho — app deve permitir buscar ou cadastrar alimentos de restaurantes/lanchonetes

---

## 8. Controle de hidratação

- Cada membro registra a ingestão de água ao longo do dia
- Meta padrão: **2 litros por dia** (ajustável por membro)
- O app mostra o progresso de hidratação do dia (ex: barra de progresso)
- Lembrete enviado caso a meta não tenha sido atingida até determinado horário

---

## 9. Notificações e lembretes

O app envia lembretes automáticos para:

- Registrar o peso (caso não tenha sido feito nos últimos X dias)
- Registrar a alimentação do dia
- Ingestão de água (caso não tenha atingido a meta diária)

- Lembretes devem ser configuráveis (horário, ativar/desativar) por membro

---

## 10. Requisitos de plataforma

- **Web:** funciona em qualquer navegador moderno
- **Desktop:** layout adaptado para telas grandes
- **Mobile:** layout mobile-first, otimizado para uso no celular no dia a dia
- **Responsividade:** funciona em telas de 320px até 2560px+
- **Sem app nativo:** funciona como PWA (Progressive Web App) — pode ser "instalado" no celular direto pelo navegador, sem precisar de App Store ou Google Play

---

## 11. Stack tecnológica

| Parte | Tecnologia | Motivo |
|---|---|---|
| Framework | Next.js (React + TypeScript) | Pronto para crescer com backend no futuro sem reescrever o projeto |
| Estilo | Tailwind CSS | Responsividade mobile-first nativa, desenvolvimento rápido |
| Gráficos | Recharts | Leve, fácil de usar com React, visual limpo |
| Banco de dados (MVP) | Dexie.js (IndexedDB) | Suporta volume de dados de 6 membros sem estourar |
| PWA | next-pwa | Permite instalar o app no celular sem App Store |

## 12. Persistência de dados

- **MVP:** dados salvos localmente no navegador via IndexedDB (Dexie.js) — sem necessidade de servidor
- **Futuro:** backend com banco de dados para sincronização entre dispositivos e membros da família

---

## 13. Funcionalidades — prioridades

### MVP (versão inicial)
- [ ] Cadastro de perfil por membro (nome, altura, peso inicial, meta)
- [ ] Registro de peso com histórico
- [ ] Cálculo e exibição de IMC
- [ ] Sugestão automática de meta de peso
- [ ] Gráfico de evolução do peso
- [ ] Dashboard com resumo da família
- [ ] Registro simples de exercícios
- [ ] Registro de refeições com calorias (banco de alimentos base)
- [ ] Controle de hidratação diária
- [ ] Mensagens motivacionais
- [ ] Notificações / lembretes

### Futuro
- [ ] Sincronização entre dispositivos (backend + login)
- [ ] Correlação treino × perda de peso
- [ ] Expansão do banco de alimentos
- [ ] Exportação de dados (PDF, planilha)
- [ ] Histórico de medidas corporais (cintura, quadril, etc.)

---

## 14. Tom e experiência

- Interface **simples e encorajadora** — não pode ser intimidadora para quem não conhece nutrição
- Feedback positivo ao atingir metas ou manter consistência
- Linguagem em **português brasileiro**
- Visual limpo, com foco nos dados mais importantes
