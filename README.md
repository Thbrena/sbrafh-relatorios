# SBRAFH - Sistema de Relatórios

Sistema de relatórios para a associação SBRAFH, desenvolvido com Next.js e SQL Server.

## Funcionalidades

- **Relatório de Sócios**: Lista completa de sócios da associação com informações detalhadas
- **Relatório de Cursos**: Cursos oferecidos, instrutores, vagas e informações gerais
- **Relatório de Inscrições**: Inscrições realizadas nos cursos com status e pagamentos
- **Relatório Financeiro**: Receitas de cursos e anuidades com totalizadores

## Tecnologias Utilizadas

- Next.js 14
- TypeScript
- Tailwind CSS
- SQL Server (mssql)
- Lucide React (ícones)

## Configuração do Banco de Dados

1. Configure as variáveis de ambiente no arquivo `.env.local`:

```env
DB_SERVER=your_server_name
DB_DATABASE=sbrafh
DB_USER=your_username
DB_PASSWORD=your_password
DB_PORT=1433
```

### Para SQL Server Local:
```env
DB_SERVER=localhost
```

### Para Azure SQL:
```env
DB_SERVER=your-server.database.windows.net
```

## Instalação e Execução

1. Instale as dependências:
```bash
npm install
```

2. Execute o projeto em modo de desenvolvimento:
```bash
npm run dev
```

3. Acesse http://localhost:3000

## Deploy no Vercel

1. Faça push do código para um repositório Git
2. Conecte o repositório ao Vercel
3. Configure as variáveis de ambiente no painel do Vercel:
   - `DB_SERVER`
   - `DB_DATABASE`
   - `DB_USER`
   - `DB_PASSWORD`
   - `DB_PORT`

## Estrutura do Banco de Dados

O sistema espera as seguintes tabelas principais:

- `socios` - Informações dos sócios da associação
- `cursos` - Cursos oferecidos pela associação
- `inscricoes` - Inscrições dos sócios nos cursos
- `instrutores` - Instrutores dos cursos
- `categorias_curso` - Categorias dos cursos
- `anuidades` - Pagamentos de anuidades dos sócios

## API Endpoints

- `GET /api/relatorios/socios` - Lista de sócios
- `GET /api/relatorios/cursos` - Lista de cursos
- `GET /api/relatorios/inscricoes` - Lista de inscrições
- `GET /api/relatorios/financeiro` - Dados financeiros

## Filtros Disponíveis

Todos os endpoints suportam filtros por:
- `data_inicio` - Data inicial
- `data_fim` - Data final
- `status` - Status específico (varia por endpoint)

## Contribuição

Para contribuir com o projeto, faça um fork e envie um pull request com suas melhorias.
