# Adota PET 🐾✨

O **Adota PET** é uma plataforma full-stack moderna e visualmente premium (Liquid Glass Design) desenvolvida para facilitar a conexão entre abrigos de animais e potenciais adotantes. O projeto permite a gestão completa de animais, suporte a doações via Pix e contato direto via WhatsApp.

## 🚀 Funcionalidades Principais

### Para Adotantes
- **Busca Avançada**: Filtros dinâmicos por espécie, raça e localização.
- **Perfis Detalhados**: Cada pet possui uma página exclusiva com sua história, saúde e galeria de fotos.
- **Adoção Direta**: Botão "Quero Adotar" que inicia uma conversa personalizada no WhatsApp do abrigo.
- **Doações Inteligentes**: Página dedicada para apoio financeiro aos abrigos parceiros via Pix.

### Para Abrigos (Dashboard)
- **Autenticação Segura**: Painel protegido via Supabase Auth.
- **Gestão de Pets**: Cadastro, edição e exclusão de animais em tempo real.
- **Upload de Mídia**: Integração com Supabase Storage para armazenamento de fotos reais dos animais.
- **Estatísticas**: Resumo de pets ativos, candidatos e impacto do abrigo.

## 🛠️ Stack Técnica

- **Frontend**: [Next.js 15](https://nextjs.org/) (App Router, Server Components)
- **Estilização**: [Tailwind CSS v4](https://tailwindcss.com/) com design Liquid Glass.
- **Banco de Dados**: [SQLite](https://sqlite.org/) com [Prisma 7](https://www.prisma.io/).
- **Backend/BaaS**: [Supabase](https://supabase.com/) (Auth, Storage, Postgres opcional).
- **Animações**: [Framer Motion](https://www.framer.com/motion/).
- **Ícones**: [Lucide React](https://lucide.dev/).

## ⚙️ Configuração Local

1. **Clone o repositório**:
   ```bash
   git clone https://github.com/RenanDurval/AdotaPET.git
   cd AdotaPET
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente**:
   Crie um arquivo `.env` na raiz com suas credenciais do Supabase:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=seu_url_do_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anon_do_supabase
   DATABASE_URL="file:./dev.db"
   ```

4. **Prepare o Banco de Dados**:
   ```bash
   npx prisma migrate dev --name init
   npx prisma db seed
   ```

5. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

Abra [http://localhost:3000](http://localhost:3000) para ver o resultado.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---
Desenvolvido com ❤️ para ajudar os animais.
