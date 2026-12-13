# Organiza+

PROJETO: https://organiza-plus-drab.vercel.app/

API REST desenvolvida com Java e Spring Boot para gerenciamento de clientes, serviços, anotações e acompanhamento de atividades de profissionais autônomos e pequenos negócios.

## Tecnologias utilizadas

- Java 21
- Spring Boot 4.2.0
- Spring Data JPA
- Hibernate
- PostgreSQL
- Maven
- Springdoc OpenAPI / Swagger
- Git e GitHub

## Funcionalidades

### Usuários
- Cadastro de usuários.
- Listagem de usuários.
- Utilização de DTOs para separar os dados de entrada e saída, evitando retornar a senha nas respostas da API.

### Clientes
- Cadastro de clientes.
- Listagem de todos os clientes.
- Busca por ID.
- Atualização de dados.
- Exclusão de clientes.

### Serviços
- Cadastro de serviços vinculados a clientes.
- Listagem de serviços.
- Busca por ID.
- Atualização de serviços.
- Exclusão de serviços.
- Controle de valor, status e datas.

### Anotações
- Cadastro de anotações vinculadas a clientes.
- Possibilidade de vincular uma anotação a um serviço.
- Listagem e consulta por ID.
- Atualização e exclusão de anotações.
- Registro automático da data de criação.

### Dashboard
- Resumo da quantidade de clientes cadastrados.
- Resumo da quantidade de serviços.
- Resumo da quantidade de anotações.

### Cálculo de juros
- Cálculo de juros com percentual informado pelo usuário.
- Seleção da estratégia de cálculo.
- Opções disponíveis: `SIMPLES` e `ESPECIAL`.

Exemplo: para um valor de R$ 1.000,00 e uma taxa de 3%, o cálculo retorna R$ 30,00 de juros.

## Padrões de projeto

### Strategy
Implementação do padrão Strategy para organizar as estratégias de cálculo de juros, permitindo selecionar a estratégia utilizada por meio da API.

### Facade
Implementação do padrão Facade para centralizar a consulta de informações utilizadas no resumo do Dashboard, simplificando o acesso aos repositórios.

## Endpoints principais

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/usuarios` | Cadastrar usuário |
| GET | `/usuarios` | Listar usuários |
| POST | `/clientes` | Cadastrar cliente |
| GET | `/clientes` | Listar clientes |
| GET | `/clientes/{id}` | Buscar cliente |
| PUT | `/clientes/{id}` | Atualizar cliente |
| DELETE | `/clientes/{id}` | Excluir cliente |
| POST | `/servicos` | Cadastrar serviço |
| GET | `/servicos` | Listar serviços |
| GET | `/servicos/{id}` | Buscar serviço |
| PUT | `/servicos/{id}` | Atualizar serviço |
| DELETE | `/servicos/{id}` | Excluir serviço |
| POST | `/anotacoes` | Cadastrar anotação |
| GET | `/anotacoes` | Listar anotações |
| GET | `/anotacoes/{id}` | Buscar anotação |
| PUT | `/anotacoes/{id}` | Atualizar anotação |
| DELETE | `/anotacoes/{id}` | Excluir anotação |
| GET | `/dashboard/resumo` | Consultar resumo |
| GET | `/juros/calcular` | Calcular juros |

## Exemplo de cálculo de juros

Requisição:

`GET /juros/calcular?valor=1000&taxaPercentual=3&tipo=SIMPLES`

Resultado:

```json
30.00
```

Parâmetros:
- `valor`: valor principal.
- `taxaPercentual`: percentual de juros desejado.
- `tipo`: estratégia de cálculo (`SIMPLES` ou `ESPECIAL`).

## Estrutura do projeto

```text
com.organizaplus.organiza_plus
│
├── controller
├── dto
├── entity
├── exception
├── facade
├── repository
├── service
└── strategy
```

## Configuração do projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/GeovanniChaves/organiza_plus.git
```

### 2. Criar o banco de dados

No PostgreSQL, execute:

```sql
CREATE DATABASE organiza_plus;
```

### 3. Configurar o application.properties

Configure as credenciais do seu PostgreSQL:

```properties
spring.application.name=organiza-plus

spring.datasource.url=jdbc:postgresql://localhost:5432/organiza_plus
spring.datasource.username=postgres
spring.datasource.password=SUA_SENHA

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Substitua `SUA_SENHA` pela senha configurada no seu PostgreSQL.

### 4. Executar a aplicação

Pelo terminal, na pasta do projeto:

```bash
mvn spring-boot:run
```

## Documentação e testes

A documentação interativa da API está disponível pelo Swagger:

http://localhost:8080/swagger-ui/index.html

Por meio dele, é possível testar os endpoints, enviar requisições e visualizar as respostas da API.

## Repositório

GitHub: https://github.com/GeovanniChaves/organiza_plus

---

Projeto desenvolvido como atividade prática de estudos em Java, Spring Boot, desenvolvimento de APIs REST e padrões de projeto.
