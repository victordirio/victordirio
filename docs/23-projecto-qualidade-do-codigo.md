# 23. Qualidade do Código

## Identificação

- Repositório: [victordirio/Qualidade_De_Codigo](https://github.com/victordirio/Qualidade_De_Codigo)
- Enquadramento declarado no README: trabalho académico.
- Estado actual: por confirmar; não foi inferido a partir da existência do
  repositório ou da configuração de publicação.
- Demonstração pública: não confirmada.

## Funcionalidade observável

O projecto compara duas implementações de processamento de encomendas usando
os mesmos dados:

1. Uma versão original que concentra cálculo, desconto e factura numa função.
2. Uma versão refatorada que separa estas responsabilidades em funções
   especializadas.
3. Uma interface FastHTML que executa as duas versões e compara valores e
   facturas.
4. Testes `pytest` para o processamento e a interface, além de um resumo dos
   resultados de testes.

As funcionalidades e a organização acima estão descritas no
[README](https://github.com/victordirio/Qualidade_De_Codigo/blob/main/README.md)
e podem ser confrontadas com os ficheiros
[main.py](https://github.com/victordirio/Qualidade_De_Codigo/blob/main/main.py),
[pedido_original.py](https://github.com/victordirio/Qualidade_De_Codigo/blob/main/implementacoes/pedido_original.py),
[pedido_refatorado.py](https://github.com/victordirio/Qualidade_De_Codigo/blob/main/implementacoes/pedido_refatorado.py)
e
[test_processamento_pedidos.py](https://github.com/victordirio/Qualidade_De_Codigo/blob/main/tests/test_processamento_pedidos.py).

## Tecnologias verificadas

- Python 3.12.
- FastHTML para a aplicação ASGI e os componentes.
- HTMX para actualização do painel de resultados.
- pytest para testes.
- CSS próprio para a interface.

As tecnologias são declaradas no README e em `requirements.txt`; não se
acrescentam ferramentas que aparecem apenas numa configuração histórica ou
numa hipótese de publicação.

## Evidência de contribuição

O histórico público atribui à conta `victordirio` vários commits de evolução,
incluindo a migração de Streamlit para FastHTML e alterações à aplicação,
estrutura de componentes, serviços e testes. Por exemplo:

- [Migração de Streamlit para FastHTML](https://github.com/victordirio/Qualidade_De_Codigo/commit/41a52a4bfe782fa6a6bf4f52147ff48c56a24fac).
- [Preparação de deploy no Render e validação da SESSKEY](https://github.com/victordirio/Qualidade_De_Codigo/commit/e49a7922ad8bfbe275d4f465445b670e5b0bbfec).

O histórico também inclui um commit de outra conta, [“Teste de integração
GitHub”](https://github.com/victordirio/Qualidade_De_Codigo/commit/20f6369632a5d734cb81c4d1be8617636870e34d).
Isto confirma actividade de mais de uma conta no histórico, mas não determina
por si só a composição formal do grupo nem a divisão final do trabalho.

## Texto usado no portfólio

O resumo, a finalidade, as tecnologias e os exemplos funcionais apresentados
no portfólio derivam do repositório público. A contribuição individual é
descrita como alterações atribuídas à conta `victordirio`, e não como autoria
exclusiva. O estado, o contexto completo do grupo e a responsabilidade exacta
por cada parte permanecem por confirmar.
