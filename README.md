# Cadastro de Alunos

Projeto simples feito em JavaScript para guardar o nome e as notas de alguns alunos, calcular a média de cada um e mostrar se ele foi aprovado ou reprovado.

## O que o programa faz

- Guarda os alunos em uma lista (array). Cada aluno tem um nome e duas notas.
- Calcula a média das duas notas de cada aluno.
- Se a média for 7 ou mais, mostra "Aprovado". Se for menor que 7, mostra "Reprovado".
- Passa por todos os alunos da lista, um por um, usando o `forEach`.
- Verifica se as notas são válidas. Uma nota só é válida se for um número entre 0 e 10. Se não for, o programa avisa o problema e segue para o próximo aluno.

## O que eu usei

- JavaScript
- Array de objetos (a lista de alunos)
- Função (para calcular a média)
- `if/else` (para decidir entre aprovado e reprovado)
- `forEach` (para repetir o código para cada aluno)

## Como rodar o projeto

1. Instale o [Node.js](https://nodejs.org/) no computador.
2. Baixe ou clone este repositório.
3. Abra a pasta do projeto no terminal.
4. Digite o comando abaixo e aperte Enter:

```bash
node index.js
```

## Exemplo do que aparece na tela

```
Arrascaeta 8.75 Aprovado
Gerson 6.50 Reprovado
Pedro 8.50 Aprovado
Bruno Henrique 5.50 Reprovado
De La Cruz - notas inválidas (use números entre 0 e 10)
Léo Pereira - notas inválidas (use números entre 0 e 10)
```

## Observação

Os dois últimos alunos da lista foram colocados com notas erradas de propósito, para testar se o programa avisa quando uma nota é inválida.