# 💱 Conversor de Moedas

Um **conversor de moedas** totalmente funcional desenvolvido com **HTML, CSS e JavaScript**, que consome uma **API de câmbio em tempo real** para converter qualquer moeda para qualquer outra.

## 🚀 Funcionalidades

- Conversão entre **diversas moedas internacionais**
- Atualização automática de **bandeiras e nomes das moedas**
- Consumo de API (`https://economia.awesomeapi.com.br`)
- Lógica inteligente para converter **qualquer moeda → qualquer moeda**
- Interface simples e responsiva

---

## 🧠 Tecnologias Utilizadas

- **HTML5** → estrutura da aplicação  
- **CSS3** → estilização e layout  
- **JavaScript (ES6+)** → lógica, integração com API e manipulação do DOM  
- **AwesomeAPI** → fornece as taxas de câmbio em tempo real  

---

## 🧩 Como Funciona

1. O usuário escolhe uma **moeda de origem** e uma **moeda de destino**.  
2. Digita o valor que deseja converter.  
3. Ao clicar em **"Converter"**, o JavaScript:
   - Faz uma requisição à **AwesomeAPI** para obter as taxas de câmbio;
   - Calcula o valor convertido;
   - Atualiza o nome, bandeira e valor na tela automaticamente.

O sistema reconhece quando o **BRL (Real)** está envolvido e adapta o cálculo para funcionar em todos os casos.

---

## ⚙️ Como Executar o Projeto

1. Clone o repositório:
   ```bash
   git clone https://github.com/seuusuario/nome-do-repositorio.git](https://github.com/LucasFreitas07/projeto-conversor-moedas)
