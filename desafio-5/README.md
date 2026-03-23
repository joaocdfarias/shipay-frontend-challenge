# Desafio 5 - Arquitetura BFF

## Conceito e por que usar

Backend for Frontend (BFF) vai ser a camada intermediária entre o frontend (client) e os microsserviços. Seu principal objetivo é servir as necessidades específicas de cada cliente. Então, ao invés de cada cliente (web, mobile, TV) ter que chamar diretamente vários microsserviços, ele pode fazer uma única chamada para o BFF, que vai orquestrar as chamadas necessárias e retornar os dados já formatados e filtrados para o cliente.

No contexto de streaming, os benefícios diretos vão ser: o client Web não precisa fazer 3 chamadas para montar a tela inicial, o Mobile não recebe dados desnecessários que consomem banda, e a TV não precisa lidar com dados que não são relevantes para a interface dela. Então, a lógica de cada cliente fica centralizada por interface, sem que o microsserviço precise se preocupar com as particularidades de cada cliente.

## Design da solução

Teria múltiplos BFFs, um para cada cliente, as principais razões para isso são:

- **Requisitos e ciclos de desenvolvimento diferentes**: O cliente Web muda com mais frequência do que a TV, por exemplo. Ter apenas um BFF pode acabar criando um acoplamento indesejado, onde mudanças para um cliente impactam os outros.
- **Contratos da API diferentes**: Cada cliente tem suas necessidades, um único BFF teria que lidar com muitos casos de uso e isso pode levar a uma API inflada e difícil de manter. Por exemplo, o Web precisa de título, sinopse, avaliações, enquanto a TV só precisa de título e imagem. Tentar servir esses dois tipos de contrato em um único BFF pode levar a uma API confusa e difícil de usar.
- **Times de desenvolvimento diferentes**: Embora seja particular de cada empresa, é normal que tenham diferentes times trabalhando em cada cliente. Ter um BFF separado para cada cliente pode facilitar a organização e a autonomia dos times, já que cada um pode focar nas necessidades específicas do seu cliente sem se preocupar com os outros.

### Diagrama simples

```txt
[Web App] ---------> [BFF Web] --------\
[Mobile App] ------> [BFF Mobile] ------+--> [MS Catálogo]
[Smart TV App] ----> [BFF TV] ----------+--> [MS Usuários]
                                        \--> [MS Streaming]
```

![Arquitetura BFF](./assets/bff_streaming_architecture.svg)

## Distribuição de lógicas e responsabilidades

a. **Renderizar botões/layout por dispositivo**: Responsabilidade do cliente. A UI é responsabilidade da camada de apresentação de cada plataforma. <br /> <br />
b. **Agregar Catálogo + Recomendações para usuários**: Responsabilidade do BFF Web. Vai ser a responsabilidade do BFF chamar o MS de catálogo e MS de usuários em paralelo, para o mesmo agregar os dados e montar um payload específico para o cliente Web. <br /> <br />
c. **Lista simplificada de lançamentos**: Responsabilidade do BFF Mobile. O MS de catálogo pode retornar uma lista com sinopse, elenco, classificações, etc. O BFF Mobile pode filtrar esses dados e retornar apenas o título e a imagem, para otimizar a experiência do usuário e reduzir o consumo de banda. <br /> <br />
d. **Regra de negócio para registrar vídeo assistido**: Responsabilidade do MS de usuários. Isso é uma regra de negócio que tem a ver com o comportamento do usuário, então faz mais sentido que ela esteja no domínio de usuários. O BFF vai apenas repassar a chamada, não vai saber o que é um vídeo assistido, isso é uma abstração que o BFF não precisa conhecer. <br /> <br />
e. **Adaptar qualidade de streaming conforme conexão do mobile**: Vai ser responsabilidade do BFF Mobile + MS de streaming. O BFF vai receber a informação da qualidade da conexão do cliente e repassar para o MS de streaming. A lógica de decisão de qual qualidade servir é do BFF, já que ele tem a visão do cliente, mas a implementação de como servir a qualidade correta é do MS de streaming, que é o responsável por entregar o conteúdo. <br /> <br />
f. **Validação de formato de e-mail no cadastro web**: Responsabilidade do Cliente + validação extra no BFF Web e MS de usuários. Fazer a validação no cliente é importante para dar um feedback imediato, sem a necessidade de fazer uma chamada para o servidor. No entanto, é importante também ter uma validação no BFF e no MS de usuários, para garantir a integridade dos dados. <br /> <br />
