# SAMIRA LIMEIRA — Portfólio

Projeto Next.js (App Router), React, TypeScript, Tailwind CSS e Framer Motion. Nenhuma fotografia externa foi usada. O acervo permanece vazio até o envio das imagens originais.

## Executar
Requer Node.js 22 (ou versão compatível com Next.js 15).

```sh
npm install
npm run dev
```
Abra http://localhost:3000. Para verificar: `npm run typecheck` e `npm run build`. Para servir o build: `npm start`.

## Personalizar
Edite `data/portfolio.ts`: perfil, e-mail, URLs completas do Instagram e WhatsApp (https://wa.me/55DDDNUMERO), retrato, projetos e seleção de abertura. Coloque arquivos em `public/photos/nome-do-projeto/`. Use as dimensões reais em pixels e alt descritivo. Não é necessário criar novas páginas manualmente. Exemplo de estrutura (apenas instrução, não um projeto existente):

```ts
{ slug: 'nome-real', title: 'Título real', category: 'Categoria real',
  description: 'Contexto confirmado',
  photos: [{src:'/photos/nome-real/01.jpg',alt:'Descrição da fotografia',width:1800,height:1200}] }
```
A primeira foto será capa; a ordem no array define a sequência. Preencha créditos, ano e localização apenas quando confirmados. Use JPEG/WebP de boa qualidade e mantenha originais em backup. As imagens não são cortadas; o Next Image entrega tamanhos responsivos.

## Contato real
Copie `.env.example` para `.env.local`. Crie conta no Resend, verifique um domínio remetente e gere uma API key. Configure RESEND_API_KEY, CONTACT_FROM (remetente autorizado) e CONTACT_TO (seu e-mail). O servidor envia ao Resend e informa sucesso apenas se o serviço aceitar. Sem configuração, o formulário fica desabilitado. Antes de publicar, teste com seu próprio e-mail; recomenda-se adicionar limitação de requisições persistente e proteção anti-spam (há um honeypot básico).

## Vercel
1. Crie um repositório Git e envie os arquivos (não inclua `.env.local`).
2. Na Vercel, New Project → importe o repositório; selecione Next.js.
3. Em Settings → Environment Variables, cadastre as variáveis de `.env.example` com valores reais.
4. Deploy. Verifique navegação, imagens, formulário e acessibilidade em desktop e celular.
5. Para domínio próprio: Settings → Domains → Add Domain. Cadastre no seu provedor de DNS exatamente os registros solicitados pela Vercel. Aguarde a validação e HTTPS. Atualize SITE_URL e faça novo deploy.

## Pendências
- Fotografias originais, retrato, títulos e dados dos projetos, e-mail, Instagram, WhatsApp, domínio, credenciais Resend.
- Configurar imagem Open Graph real quando o acervo estiver disponível.
- Instalar dependências, executar build/typecheck e testar navegador e entrega do formulário. O ambiente de criação não dispõe de dependências npm em cache; execução não validada.
- Tipografia escolhida: Georgia e Arial, fontes locais do sistema, evitando dependência externa. Pode substituir por fontes licenciadas.


## Acervo incorporado
Fotos individuais extraídas do PDF, sem renderizar as colagens. As 25 exportações PNG do ZIP estão em `acervo-zip/`, separadas por projeto para substituição opcional. Edite `title` em `data/portfolio.ts` para renomear cada projeto; deixe vazio para mostrar somente a categoria. Instagram: preencha `instagram` com a URL exata do perfil. WhatsApp e e-mail já configurados. Os textos alternativos iniciais são identificadores de projeto e devem ser refinados com descrições de cada cena.
