# Projeto: App de Acompanhamento de Emagrecimento

## Visão geral

App web responsivo para acompanhamento de emagrecimento, criado para uso pessoal e familiar (6 membros). Substitui apps pagos como MyFitnessPal. Funciona como PWA — sem necessidade de App Store.

Definição completa do projeto em [project-definition.md](project-definition.md).

## Funcionalidades principais

- Registro e histórico de peso por membro
- Cálculo de IMC e sugestão de meta de peso ideal
- Gráfico de evolução do peso
- Dashboard com resumo de todos os membros da família
- Registro simples de exercícios (academia, caminhada)
- Controle de calorias por refeição com banco de alimentos pré-cadastrado
- Controle de hidratação diária
- Notificações e lembretes configuráveis
- Mensagens motivacionais

## Stack tecnológica

| Parte | Tecnologia |
|---|---|
| Framework | Next.js (React + TypeScript) |
| Estilo | Tailwind CSS |
| Gráficos | Recharts |
| Banco de dados (MVP) | Dexie.js (IndexedDB) |
| PWA | next-pwa |

## Requisitos não-funcionais

- Responsivo: 320px até 2560px+ (mobile-first)
- Linguagem: português brasileiro
- MVP com dados em IndexedDB (Dexie.js); backend para sincronização no futuro
- PWA: instalável no celular sem App Store

## Estrutura de pastas

```
src/
  app/             # rotas Next.js (App Router)
  components/      # componentes reutilizáveis
  hooks/           # lógica reutilizável
  utils/           # funções auxiliares (cálculo IMC, calorias, etc.)
  types/           # tipos TypeScript
  data/            # banco de alimentos base, mensagens motivacionais
  lib/             # configuração do Dexie (banco de dados)
```

## Convenções

- TypeScript em todo o projeto
- Componentes funcionais com hooks
- Português brasileiro em toda a UI
- Testes unitários para lógica de negócio (IMC, soma de calorias, metas)

## Como rodar

```bash
npm run dev     # desenvolvimento em http://localhost:3000 (PWA desativado)
npm run build   # build de produção (gera service worker)
npm run start   # serve o build de produção em http://localhost:3000
```

> Para instalar no celular: rodar `npm run build && npm run start`, abrir no navegador do celular e usar "Adicionar à tela inicial".
