# TOOLINECALL V1 — Frontend starter

## O que está incluído
- Landing page responsiva.
- Dashboard demonstrativo.
- Ecrã de preparação de reunião (ainda sem transmissão WebRTC).
- Ecrã visual de login (autenticação ainda não ligada).
- Helpers iniciais para Supabase browser/server.
- Identidade azul-marinho, branco e azul elétrico.

## Requisitos
- Node.js 20.9 ou superior
- Conta GitHub
- Projecto Supabase
- Conta Vercel

## Executar localmente
1. Descompacte o projecto.
2. Abra a pasta no VS Code.
3. Execute `npm install`.
4. Copie `.env.example` para `.env.local`.
5. Preencha as variáveis Supabase quando o projecto Supabase estiver pronto.
6. Execute `npm run dev`.
7. Abra `http://localhost:3000`.

O frontend de demonstração pode ser visto sem configurar Supabase; as páginas de autenticação e dados reais serão ligadas numa fase seguinte.

## Publicar
1. Crie um repositório GitHub vazio.
2. Envie os ficheiros deste projecto para o repositório.
3. Importe o repositório na Vercel.
4. Configure `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY` nas Environment Variables da Vercel.
5. Faça Deploy.

## Estado honesto da V1
Esta entrega é a fundação visual e estrutural. Não inclui ainda autenticação funcional, base de dados criada, sinalização, servidor TURN, transmissão WebRTC, pagamentos ou gravação. O botão de continuar para reunião informa que a sala real será ligada numa etapa posterior.
