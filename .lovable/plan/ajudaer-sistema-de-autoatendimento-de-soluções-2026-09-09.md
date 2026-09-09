# AJUDAER — Sistema de Autoatendimento de Soluções

Plataforma completa: portal público de busca de soluções + painel administrativo, com banco de dados, upload de arquivos e funcionamento offline.

## Etapa 1 — Base e banco de dados (Lovable Cloud)

Ativar o Lovable Cloud e criar a estrutura de dados:

- **solucoes** — título, conteúdo formatado (rich text), palavras-chave, setor, imagens, referências cruzadas a outras soluções, contador de acessos
- **documentos** — nome, descrição, arquivo, ordem
- **setores** — nome, gestores (nome, ramal, e-mail)
- **sugestoes** — texto, ramal, status (nova/em análise/concluída), vista pelo autor
- **coletas** — problema, solução sugerida, ramal, status, vista pelo autor
- **avaliacoes** — solução, positivo/negativo, comentário
- **broadcast** — mensagens exibidas no portal, período de exibição
- **aparencia / configuracoes** — logo, banner, respostas padrão, assinatura do rodapé
- **admins e permissões** — administrador principal + admins secundários com permissões por módulo
- **buscas** — registro de termos buscados (alimenta "10 mais buscadas" e "motivos mais acessados")

Armazenamento de arquivos para logo, banner, imagens das soluções e documentos.
Leitura pública liberada apenas para o conteúdo do portal; escrita e áreas administrativas protegidas por login.
Cache local no navegador para que o portal continue funcionando sem conexão.

## Etapa 2 — Página inicial pública

Layout de 3 colunas com cabeçalho fixo (logo, claro/escuro, acesso admin, botão "Sugestão" com contador de não lidas):

- **Esquerda:** documentos úteis para download direto
- **Centro:** banner customizável, busca em tempo real (com atraso curto para não pesar), cartões de resultado clicáveis e contador de resultados
- **Direita:** as 10 soluções mais buscadas

Rodapé com assinatura discreta configurável.

## Etapa 3 — Painéis de solução

Janelas flutuantes sobre a página:

- arrastáveis, empilháveis, várias abertas ao mesmo tempo
- conteúdo formatado, galeria de imagens com zoom
- controle de tamanho da fonte
- links para soluções relacionadas
- avaliação positiva/negativa com comentário

## Etapa 4 — Experiência de uso

- Atalhos de teclado: `/` foca a busca, setas navegam resultados, Enter abre, Esc fecha
- Tutorial de boas-vindas em 4 passos (mostrado uma vez)
- Sons curtos de retorno (abrir, fechar, avaliar), com opção de desligar
- Mensagens de broadcast exibidas no portal

## Etapa 5 — Páginas públicas adicionais

- **/coleta** — formulário público: problema encontrado, solução sugerida e ramal
- **/minhas-sugestoes** — acompanhamento do status das sugestões e coletas enviadas, marcando como vistas

## Etapa 6 — Painel administrativo

- **/admin-login** — login seguro; admin principal e admins secundários com permissões por módulo
- **/admin** — painel com:
  - Estatísticas: total de acessos, soluções mais vistas, motivos mais buscados, botão de limpeza de métricas
  - Soluções: criar/editar com editor de texto formatado, imagens e referências cruzadas
  - Documentos: enviar, renomear, ordenar, excluir
  - Setores: gestores e busca de atribuições
  - Aparência: logo e banner
  - Sugestões e Coletas: leitura, mudança de status e resposta
  - Avaliações: leitura e filtros
  - Broadcast: criar e agendar mensagens
  - Configurações: respostas padrão, assinatura do rodapé e reset total do sistema

## Detalhes técnicos

- TanStack Start com rotas próprias para `/`, `/coleta`, `/minhas-sugestoes`, `/admin-login` e `/admin`
- Lovable Cloud (Postgres + storage + autenticação) com políticas de acesso por linha; papéis de admin em tabela separada
- Leituras públicas via funções de servidor com chave pública; ações administrativas exigem sessão autenticada
- Estado do portal em cache local (localStorage) para modo offline, com sincronização ao reconectar
- Sistema de design com tema claro/escuro em tokens semânticos; sem cores fixas nos componentes

## Perguntas em aberto

- E-mail e senha do administrador principal (informe depois do aceite; será criado de forma segura)
- Logo, banner e textos institucionais: enquanto não forem enviados, uso imagens e textos provisórios claramente marcados
