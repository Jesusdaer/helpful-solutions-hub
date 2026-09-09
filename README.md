# Helpful Solutions Hub

Construir a plataforma AJUDAER (Sistema de Autoatendimento de Soluções) completa com interface pública e painel administrativo:

1. Página inicial pública (Home) com layout de 3 colunas:
   - Esquerda: Documentos úteis para download direto.
   - Centro: Banner customizável, barra de pesquisa em tempo real com debounce, resultados com cartões clicáveis e contador.
   - Direita: Lista das 10 soluções mais buscadas.
   - Header fixo com logo, alternador de tema claro/escuro, acesso admin e botão "Sugestão" com badge de não lidas.
   - Painéis de solução flutuantes, arrastáveis e empilháveis com rich text, galeria com zoom, controle de zoom de fonte e diálogo de avaliação (positivo/negativo).
   - Atalhos de teclado (/, setas, Enter, Esc), onboarding de 4 passos, sons via Web Audio API e assinatura discreta no rodapé.

2. Páginas públicas adicionais:
   - /minhas-sugestoes: acompanhamento de status de sugestões e coletas enviadas com marcação de vistas.
   - /coleta: formulário público de contribuição de problemas e soluções sugeridas com ramal.

3. Painel Administrativo (/admin e /admin-login):
   - Login com credenciais seguras e suporte a admins secundários com permissões granulares.
   - Dashboard com estatísticas, métricas de soluções, motivos mais acessados e botão de limpeza.
   - Gerenciadores: Soluções (com rich text, imagens e referências cruzadas), Documentos, Setores (com gestores e busca de atribuições), Aparência (logo/banner), Sugestões, Avaliações, Mensagens de Broadcast e Coletas.
   - Configurações do sistema (respostas padrão, assinatura do rodapé e reset total).

4. Configurar banco de dados no Lovable Cloud com as tabelas necessárias, storage de arquivos e suporte a modo offline via localStorage.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b8a05a1e-e262-49e4-aa81-bc37f99b5c42).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
