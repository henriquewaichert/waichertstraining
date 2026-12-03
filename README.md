# Waichert’s Training

## Publicação no GitHub e na Netlify

Extraia o ZIP e envie o conteúdo para a raiz do repositório. O arquivo package.json deve aparecer na mesma tela que as pastas src e public. O netlify.toml configura Node 22, a compilação e a publicação de dist.

O painel usa Firebase Authentication por e-mail e senha. No Firestore, o acesso exige o documento admins/{uid} com active igual a true. Teste a página inicial e o painel antes de publicar em produção.

## Rodar localmente

1. Instale Node.js 20.19+ ou 22.12+.
2. Abra esta pasta em um terminal.
3. Execute `npm install` e `npm run dev`.
4. Abra o endereço local exibido.
5. Para gerar o site: `npm run build`. A pasta `dist` é publicada no Netlify.

## Netlify

Conecte o repositório ou importe o projeto. Build: `npm run build`; diretório de publicação: `dist`. O arquivo `netlify.toml` configura a navegação SPA. Site público em `/`; administração em `/#admin` (ou `/admin`).

## Firebase — preparação indispensável

O app Web já está configurado em `src/firebase.js` com identificadores públicos do Firebase. **Não coloque senhas ou credenciais privadas nesse arquivo.**

1. No Firestore, aba Regras, publique o conteúdo de `firestore.rules` (substitui a regra inicial de bloqueio total).
2. No Firebase Authentication > Usuários, copie o UID exato da conta de administrador.
3. No Firestore > Dados > Iniciar coleção, crie **admins**. O ID do documento deve ser **exatamente o UID do usuário**, não o e-mail.
4. Adicione um campo `active` do tipo **boolean** com valor `true` e salve. Não conceda `active=true` a contas desconhecidas.
5. Entre em `/#admin` com o e-mail e senha do Authentication. As demais coleções são criadas automaticamente ao cadastrar alunos e aulas.
6. Quando a Aninha tiver conta própria, crie o usuário dela no Authentication e outro documento `admins/{uid}` com `active: true`. Revogue acessos antigos quando necessário.

**Segurança:** As regras restringem leitura e gravação a administradores autorizados; os documentos `admins` só podem ser escritos pelo Console/SDK administrativo. O site público não lê dados de alunos. Faça testes de permissão antes de uso real. Não armazene informações médicas/sensíveis em observações sem uma análise adequada de privacidade/LGPD.

## Funcionalidades presentes

- Site institucional: hero com arte SVG, apresentação, questionário de objetivos, cartões giratórios, serviços, locais e FAQ.
- Questionário com envio de respostas pelo WhatsApp.
- Painel: login, contadores, cadastro e edição de alunos, calendário mensal com nomes e horários, aulas por dia, cadastro e edição de agendamentos, recorrências simples (ocorrências individuais), bloqueio de horário pontual.
- Prevenção de sobreposição de agendamentos na interface.

## Limitações desta primeira implementação

- O controle de conflito de horários ocorre no cliente e **não é transacional**; antes de operação multiadministrador, implementar reserva atômica no backend ou modelo de slots.
- Recorrências geram ocorrências individuais com quantidade fixa e não são editadas como série.
- Bloqueios de disponibilidade são pontuais, não uma grade semanal completa.
- Não há envio automático de mensagens, financeiro ou área do aluno.
- Não há fotos reais ou depoimentos publicados: a seção Sobre usa arte tipográfica provisória.
- Recomendações do questionário são informativas, não prescrição de exercícios.
- Para entrar em produção com alunos reais, testar fluxo de autenticação, regras, agendamentos, acessibilidade, backups e adequação à LGPD.

## Administração: configuração obrigatória antes do deploy

### Atualização administrativa responsiva
- Repetição mensal aplica todos os dias do mês da data selecionada, inclusive fins de semana; não se repete automaticamente em meses posteriores.
- Personalizado permite selecionar datas em vários meses. A remoção de uma regra agrupada remove todas as datas da regra, mediante confirmação.
- Regras existentes continuam compatíveis; nenhuma alteração de regras Firestore ou variáveis Netlify é necessária para esta atualização.
