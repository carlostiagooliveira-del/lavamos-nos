# Lavamos nós

Painel para controlar as máquinas de uma lavanderia. Nele é possível cadastrar lavadoras e secadoras, marcar cada uma como livre, em uso ou em manutenção, e excluir.

Projeto final do Módulo 1 do Curso de Formação de Programação Aplicada (FPA Labs).

![Tela do painel com as máquinas da lavanderia](docs/tela.png)

## Tecnologias

- **Back-end:** Node.js, Express e SQLite (`better-sqlite3`)
- **Front-end:** React e Vite

## Como rodar

É preciso ter o **Node.js 22.13 ou mais novo** (confira com `node -v`) e o Git. O projeto tem duas partes, e cada uma roda em um terminal.

### 1. Baixar o projeto

```bash
git clone https://github.com/carlostiagooliveira-del/lavamos-nos.git
cd lavamos-nos
```

### 2. Back-end (terminal 1)

```bash
cd lavanderia-api
npm install
npm run popular
npm run dev
```

A API fica em http://localhost:3000. O `npm run popular` cadastra 6 máquinas de exemplo e pode ser rodado mais de uma vez sem duplicar.

### 3. Front-end (terminal 2)

Abra outro terminal na pasta `lavamos-nos` e rode:

```bash
cd lavanderia-web
npm install
npm run dev
```

Abra http://localhost:5173 no navegador.

### Configuração (opcional)

O projeto funciona sem nenhum arquivo `.env`. Para mudar um valor, copie o `.env.example` da pasta para `.env` e preencha:

| Pasta | Chave | Para que serve | Padrão |
|---|---|---|---|
| `lavanderia-api` | `PORT` | Porta da API | `3000` |
| `lavanderia-web` | `VITE_API_URL` | Endereço da API | `http://localhost:3000` |

## Rotas da API

| Método | Rota | O que faz | Sucesso | Erros |
|---|---|---|---|---|
| GET | `/maquinas` | Lista as máquinas | 200 | |
| GET | `/maquinas/:id` | Busca uma máquina | 200 | 404 |
| POST | `/maquinas` | Cadastra (`numero`, `tipo`) | 201 | 400, 409 |
| PATCH | `/maquinas/:id` | Altera `numero`, `tipo` ou `status` | 200 | 400, 404, 409 |
| DELETE | `/maquinas/:id` | Exclui | 204 | 404 |

- `tipo`: `lavadora` ou `secadora`
- `status`: `livre`, `em_uso` ou `manutencao`

Os erros voltam em JSON, no formato `{ "erro": "Máquina não encontrada" }`.

## Estrutura

```
lavanderia-api/src
  routes/         endereços da API
  controllers/    recebem o pedido e devolvem a resposta
  services/       regras e validações
  repositories/   comandos SQL
  banco/          conexão, tabela e dados de exemplo
  errors/         erro com código HTTP
lavanderia-web/src
  components/     partes da tela (JSX)
  hooks/          lógica e estado da tela (JavaScript)
  services/       api.js, o único arquivo que chama a API
  constants/      textos e opções da tela
  styles/         visual, um arquivo CSS por assunto
```

## Decisões técnicas

- **Back-end em camadas:** cada arquivo tem uma função. As rotas indicam o caminho, o controller recebe o pedido e responde, o service confere as regras e o repository fala com o banco. Se uma regra muda, a alteração fica no service.
- **SQLite em vez de uma lista na memória:** a lista se perderia quando o servidor reiniciasse. O SQLite guarda os dados em um arquivo e não exige instalar um programa de banco de dados.
- **Número repetido conferido no service e no banco:** o service responde com uma mensagem clara (409). O `UNIQUE` da tabela continua como última proteção.
- **Chamadas à API em um só arquivo:** nenhum componente usa `fetch`. Se o endereço ou o formato da API mudar, a alteração fica no `api.js`.

### O que faria diferente com mais tempo

- Cadastro dos modos de lavagem e secagem.
- Situação da máquina mudando sozinha quando o ciclo começa e termina, sem depender de um clique no painel.

## Uso de IA

- **Front-end:** feito com ajuda de IA, com autorização do professor.
- **Back-end e README:** a IA foi usada como apoio, para sugerir e explicar código, revisar e ajudar a escrever este texto.
