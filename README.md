# AgroCapacita 3.0 — Next.js + PostgreSQL

Aplicação Next.js com PostgreSQL acessado diretamente pelo servidor. O login não usa Supabase Auth: senhas novas são armazenadas com scrypt; hashes bcrypt existentes são aceitos e atualizados para scrypt após um login válido. O projeto ainda pode usar o PostgreSQL hospedado no Supabase.

## Requisitos
- Node.js 20.9+
- npm
- Projeto PostgreSQL acessível pelo servidor

## 1. Configurar banco e servidor
1. No Supabase, abra **SQL Editor** e execute primeiro `supabase/migrations/0001_agrocapacita_schema.sql`, caso ainda não tenha aplicado.
2. Execute depois **todo** o conteúdo de `supabase/migrations/0002_application_auth.sql`. Essa migração cria as tabelas de sessão, adapta os perfis existentes e preserva os IDs.
3. Para carregar o catálogo inicial com 12 cursos e materiais completos, execute `supabase/migrations/0003_agro_catalog_seed.sql`. A migração é idempotente e não duplica cursos ou aulas já cadastrados.
4. Execute `supabase/migrations/0004_lesson_content_and_quizzes.sql` para ampliar os materiais escritos e criar os quizzes de 5 questões dos cursos iniciantes, intermediários e avançados.
5. Copie `.env.example` para `.env.local`.
6. Preencha `DATABASE_URL` com a URI **Session Pooler** do painel **Connect** (use SSL). O host direto `db.<projeto>.supabase.co` pode exigir IPv6; em redes sem suporte, use o pooler. Não exponha essa URI no navegador nem em variável `NEXT_PUBLIC_*`.

## Implantação na Vercel

1. Em **Project Settings > Environment Variables**, adicione `DATABASE_URL`.
2. Use a URI do **Session Pooler** do Supabase. O projeto ativa SSL automaticamente para o host do Supabase.
3. Selecione os ambientes **Production**, **Preview** e **Development**.
4. Execute o deploy novamente com **Redeploy** depois de salvar a variável.

O cadastro cria a conta diretamente no banco e não envia confirmação de e-mail. Para alterar a senha, o usuário precisa estar logado e confirmar a senha atual. Se esquecer a senha, deve solicitar ajuda ao administrador; não há recuperação automática por e-mail.

## 2. Executar

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## 3. Criar o primeiro administrador

Depois de criar a conta pelo site, execute no SQL Editor, substituindo pelo e-mail cadastrado:

```sql
update public.profiles
set role = 'admin'
where lower(email) = lower('seu-email@exemplo.com');
```

## Segurança operacional
- `DATABASE_URL` e cookies de sessão são exclusivamente do servidor; nunca os exponha no cliente.
- O acesso direto ao PostgreSQL usa uma credencial privada que pode ignorar RLS. A autorização de cada rota e ação é feita no servidor; mantenha essa credencial protegida.
- Use senha forte para o banco e SSL.
- O SQL Editor continua sendo usado para migrações e administração; o login da aplicação não usa a API de Auth do Supabase.

## Funcionalidades
- Cadastro e login com sessão própria em cookie `HttpOnly`.
- Hash de senha scrypt e migração gradual de hashes bcrypt existentes.
- Alteração de senha autenticada com confirmação da senha atual.
- Perfis de aluno e administrador, catálogo, cursos, aulas e progresso.
- A API pública do Supabase não é usada pela aplicação; consultas passam pelo servidor com autorização própria.
