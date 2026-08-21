# Lumen

Área de membros no estilo Netflix — cursos em vídeo, áudio e PDF, com login e assinatura.

Feito para o Marcelo (pt-BR). Roda 100% local, sem cartão e sem Stripe.

## Como rodar

```
cd /workspace/lumen
npm install
npx prisma db push
npm run db:seed
npm run dev
```

Abra http://localhost:3000

## Contas de demonstração

- Admin: `admin@lumen.dev` / `admin123` — catálogo + painel `/admin`
- Aluno assinado: `aluno@lumen.dev` / `aluno123`
- Aluno sem plano: `livre@lumen.dev` / `livre123`

## Stripe (opcional)

Sem `STRIPE_SECRET_KEY` no `.env`, o botão **Assinar agora** ativa a assinatura na hora (modo demonstração).
Se as variáveis existirem, o checkout usa Stripe Checkout.

## Uploads

Arquivos enviados no admin ficam em `uploads/` e são servidos em `/api/media/<arquivo>`.
O seed usa vídeos e áudios públicos e um PDF de exemplo. Capas via picsum.photos.

## Rotas

- `/` landing
- `/login` `/cadastro` `/planos`
- `/browse` `/curso/[slug]` `/assistir/[lessonId]`
- `/conta` `/assinatura`
- `/admin` e CRUD de cursos, aulas, categorias, alunos e planos
