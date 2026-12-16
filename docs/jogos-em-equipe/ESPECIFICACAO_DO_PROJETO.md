# Especificação consolidada — Jogos em Equipe

## 1. Objetivo
Criar uma plataforma multiplayer de jogos conhecidos e originais, em formato PWA, com experiência responsiva para celular, tablet e computador. Todos os jogos serão 2D. Jogos com identidade visual clássica devem preservar sua linguagem própria; Investigação Criminal terá visual Pixel Art. A interface geral deve ser minimalista, intuitiva e organizada, com poucos menus.

## 2. Regra obrigatória de transparência da Base44
Antes de implementar qualquer funcionalidade, a Base44 deve avisar claramente quando uma solicitação ultrapassar suas capacidades, limites técnicos, limites do plano, créditos, armazenamento, integrações ou recursos disponíveis. Deve explicar o impacto e apresentar uma alternativa viável. Não deve fingir que algo foi concluído nem iniciar uma implementação inviável sem informar o usuário.

## 3. PWA
- Aplicativo instalável pelo navegador em Android e iOS, sem depender de publicação em lojas.
- Experiência semelhante a aplicativo, com atualização automática ou aviso de atualização.
- Uso normal online.
- Uso em LAN sem internet é opcional e só deve ser considerado se for tecnicamente viável e testado.
- A Base44 deve explicar limitações de PWA, atualização, notificações e funcionamento offline antes de prometer esses recursos.

## 4. Login e perfis
- Ao abrir, o usuário deve entrar em sua conta.
- Login Google ou semelhante somente se não gerar custos/créditos recorrentes incompatíveis. Caso contrário, oferecer alternativa de perfil local por dispositivo, com exportação/backup e possibilidade de sincronização independente.
- Dados persistentes, com perfil geral compartilhado entre salas.
- Cada sala pode manter personalizações próprias que sobrescrevem apelido, avatar, banner, biografia, cor, emblemas e status sem alterar o perfil geral.
- Alterações no perfil geral não podem apagar personalizações específicas das salas.
- Perfil pode incluir nome/usuário, avatar, biografia, apelido, cor, banner, molduras, emblemas/conquistas, jogos favoritos, estatísticas, data de entrada e status.

## 5. Salas
- Servidor centralizado, sem depender de um computador de jogador ligado continuamente.
- Criar sala com nome e senha.
- Para entrar, o jogador escolhe “Adicionar sala” e informa manualmente nome e senha. Não haverá catálogo público de salas.
- A sala permanece ativa mesmo quando seu criador sai.
- Após dois meses sem atividade real de jogo, a sala e seu placar podem ser apagados. Avisar antecipadamente e permitir exportação dos dados.
- Cada usuário pode salvar várias salas.
- Salas diferentes podem ter partidas simultâneas.
- Na mesma sala, só podem ocorrer partidas simultâneas de jogos diferentes.
- Banco de dados central e persistente.
- Comunicação em tempo real do estado das partidas; não haverá chat.
- Meta de latência desejada de até 30 segundos, sujeita a testes e limitações técnicas.
- Não criar jogos de reflexo que dependam de precisão de milissegundos.
- Ações devem ser ordenadas e validadas pelo horário do servidor.

## 6. Jogos incluídos
1. Ludo
2. Cara a Cara
3. Stop/Adedonha
4. Bingo
5. Banco Imobiliário
6. Máfia/Lobisomem
7. Duas Verdades e Uma Mentira
8. Tabu/Palavra Proibida
9. Mímica tradicional
10. Código Secreto/Codenames
11. Palavra Encadeada
12. Telefone Sem Fio Desenhado
13. Dixit
14. Adivinhe o Som
15. Leilão de Conhecimento

Cada jogo deve ter regras digitais completas, fluxo próprio, pontuação, exceções, desempate, desistência, desconexão, encerramento, histórico e estatísticas. Usar conteúdo original ou devidamente licenciado; não copiar materiais protegidos.

## 7. Tutoriais
Todo modo de jogo deve oferecer uma opção acessível “Como jogar”, disponível antes e durante a partida sem interromper o jogo. O tutorial deve explicar objetivo, preparação, início, ações, turnos/rodadas, pontuação, vitória, desempate, saída, desconexão e particularidades digitais. Deve corresponder exatamente à versão ativa das regras.

## 8. Sistema geral de partidas
- Ranking geral baseado em vitórias e ranking individual por jogo.
- Cada jogo deve ter mínimo de jogadores configurável; não iniciar abaixo do mínimo.
- A opção de jogo aleatório deve abrir uma confirmação com nome, imagem, descrição, duração estimada, mínimo/máximo de jogadores e participantes, com confirmar/cancelar.
- Somente administradores podem cadastrar jogos ou alterar regras, códigos e configurações estruturais.
- Jogadores comuns não podem importar, cadastrar ou publicar jogos.
- Menu durante a partida: som/volume/efeitos, tutorial e desistir ou solicitar encerramento.
- Desistência registra derrota individual; os demais continuam.
- Solicitação de encerramento abre votação SIM/NÃO. Maioria SIM encerra sem atribuir vitória/derrota; maioria NÃO mantém o jogo; empate mantém o jogo. Quem solicitou tem cooldown individual de cinco minutos.
- Apostas são propostas pelos jogadores, sem dinheiro ou transações financeiras automáticas. A proposta pode conter descrição/prêmio, número de ganhadores, condições de vitória e desempate. Cada participante aceita ou recusa individualmente. Somente quem aceitar participa e recebe o resultado. A aposta não altera regras nem ranking.
- Não haverá chat, voz, chamadas ou mensagens internas. A comunicação entre jogadores ocorre fora da plataforma.
- Recursos aprovados, desde que não consumam créditos recorrentes durante o uso: conquistas/medalhas, histórico, equipes permanentes por sala com visual/estatísticas/ranking, temas e personalização, eventos/torneios/desafios, votação de jogos, estatísticas pessoais e títulos desbloqueados por critérios. Não haverá níveis nem XP. Não haverá espectadores.

## 9. Investigação Criminal
- Jogo 2D em Pixel Art, diferente de uma simples adaptação do Detetive tradicional.
- Planejamento de 100 casos: 20 fáceis, 60 médios e 20 difíceis.
- Cada caso deve conter: título, dificuldade, tempo estimado, história, vítima, culpado(s), motivação, cronologia verdadeira, suspeitos, testemunhas, NPCs, locais/mapas, pistas públicas/ocultas/exclusivas, evidências, álibis, segredos, contradições, interações, requisitos de atributos, informações obtidas, solução secreta, matriz de pistas, critérios de avaliação e referências aos assets/áudios.
- No máximo dois culpados por caso; normalmente um. A solução precisa ser demonstrável por pistas coerentes.
- Atributos: Persuasão, Agilidade, Percepção e Análise Forense. Nenhum atributo deve dominar todos os desafios.
- Exploração livre, sem turnos; somente um detetive por local.
- Algumas pistas exclusivas podem ficar indisponíveis após coleta.
- Cada jogador terá bloco de notas privado e campo para resposta final.
- Informações podem ser compartilhadas individualmente ou em equipes.
- Equipe que resolve recebe vitória coletiva; quem solucionar sozinho recebe reconhecimento especial.
- O primeiro envio de resposta final inicia prazo de dez minutos para os demais. Quem não responder até o fim não participa da apresentação.
- Após as apresentações, revelar a solução e permitir votação da teoria mais próxima.
- NPCs podem reaparecer com continuidade, sem papel fixo entre casos.

### 9.1 NPCs
Planejamento de 100 NPCs: seis personagens especiais e 94 genéricos. Os genéricos compartilham modelos visuais por função/profissão, mas têm identidade, personalidade, diálogos, relações e comportamentos próprios. Papéis variam entre vítima, culpado, suspeito, testemunha e NPC.

Personagens especiais definidos:
- Tainá Valença: forte, inteligente, gosta de programas de computador, ama cachorro e marido, conselheira.
- Marcos Velloso: excêntrico, bom coração, tem dificuldade com palavras, teme decisões erradas e pede ajuda.
- Artur Salles: inteligente e cabeça dura; não muda de opinião sem conversa e às vezes exagera descrições.
- Luís Fernando: mais velho e experiente, conselheiro, cansado da rotina, ajuda os outros.
- Caio Yuri: quieto e desconfiado, vida amorosa confusa, pode se colocar em risco por relacionamentos; pele bronzeada.
- Jessé Nogueira: tranquilo, prestativo, tenta agradar, escuta, tem bom coração, gosta de exatas, debates geek e computadores; feições masculinas e maxilar marcado.

Os nomes são fictícios e inspirados em descrições fornecidas pelo usuário, não devem ser substituídos por nomes reais das pessoas de referência.

## 10. Bancos de conteúdo
Cada jogo pode ter banco próprio de personagens, objetos, palavras, imagens, perguntas e categorias. O conteúdo deve ser amplo, variado e evitar repetições ao máximo. Mímica exige banco especialmente grande, com muitos temas e itens. Os bancos completos serão produzidos e entregues em pacotes separados.

## 11. Mapas, imagens e organização visual
- Investigação terá aproximadamente cinco estilos de ambientes urbanos/estabelecimentos, reutilizáveis quando fizer sentido.
- Usar sprites, mapas, objetos e imagens catalogados por ID, descrição, uso, versão e licença/status.
- Preferir assets visuais separados e interfaces funcionais programadas pela Base44. Não usar imagem estática como substituto de interface interativa.
- Cada jogo deve manter identidade visual própria.
- Base44 deve validar os arquivos, associá-los aos locais corretos, informar o que foi importado e o que ficou pendente, evitando duplicações.
- Não presumir que a Base44 consegue importar automaticamente pastas ou ZIP mantendo a estrutura sem validar o suporte.

## 12. Áudio
Planejar trilha de menu, trilhas específicas de jogos, música de investigação, música de interrogatório, vocalizações não verbais de NPCs, sons de descoberta/solução/anúncio de vencedor, efeitos de interface e transições.
- Controles separados de volume e silenciar para música, efeitos e vocalizações.
- Arquivos de áudio organizados em pastas, com IDs e caminhos documentados.
- Usar áudio original ou devidamente licenciado.

## 13. Segurança e confiabilidade
- Validar no servidor ações que alteram o estado da partida, pontuação, resultados e ranking.
- Não confiar apenas em dados enviados pelo navegador.
- Proteger senhas de sala e dados pessoais.
- Prever reconexão e tratamento de desconexões sem corromper o estado.
- Registrar eventos importantes para auditoria e resolução de conflitos.
- Não prometer funcionamento perfeito sem testes reais com múltiplos usuários e dispositivos.

## 14. Etapas de desenvolvimento
1. Análise de viabilidade, limites, custos, créditos, arquitetura e riscos.
2. Protótipo de autenticação, perfis, salas e sincronização.
3. Implementação dos jogos e seus tutoriais.
4. Implementação de Investigação Criminal, casos, NPCs e mapas.
5. Inclusão dos bancos de conteúdo, imagens e áudio.
6. Testes de segurança, multiplayer, desempenho, responsividade, reconexão e persistência.
7. Correções e validação final.

## 15. Solicitação inicial à Base44
Antes de implementar, analise esta especificação e informe:
- o que é viável nativamente;
- o que exige integração ou serviço externo;
- o que depende do plano contratado;
- consumo provável de créditos, armazenamento e recursos;
- limitações de multiplayer em tempo real, autenticação, PWA e persistência;
- riscos técnicos e pontos que precisam de decisão;
- alternativas viáveis para cada limitação.

Não comece a implementação até que o usuário revise e autorize o plano de execução.
