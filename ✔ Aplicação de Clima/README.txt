# ??? Projeto: Aplicação de Clima

Este é um projeto simples de **consulta de previsão do tempo** desenvolvido com **HTML, CSS e JavaScript**, utilizando a API da OpenWeather para buscar dados climáticos em tempo real.

---

## ?? Funcionalidades

* ?? Busca de clima por nome da cidade
* ??? Exibição da temperatura atual
* ?? Temperatura máxima e mínima
* ?? Umidade do ar
* ??? Velocidade do vento
* ??? Ícone representando o clima atual
* ?? Mensagens de erro para cidades inválidas

---

## ??? Interface

A interface é composta por:

* Campo de busca para inserir o nome da cidade
* Exibição dinâmica das informações climáticas
* Área de alerta para mensagens de erro

---

## ??? Tecnologias utilizadas

* **HTML5**
* **CSS3**
* **JavaScript (Vanilla JS)**
* **Font Awesome** (ícones)
* **OpenWeather API**

---

## ?? API utilizada

Os dados climáticos são obtidos através da:

* https://api.openweathermap.org/

### Parâmetros utilizados:

* `q`: Nome da cidade
* `appid`: Chave da API
* `units=metric`: Temperatura em Celsius
* `lang=pt_br`: Resposta em português

---

## ?? Estrutura do projeto

```
? Aplicação de Clima
+-- src/
¦    +-- index.html
¦    +-- javascript/
¦    ¦   +-- script.js
¦    +-- styles/
¦        +-- style.css 
+-- README.md
```

---

## ?? Como executar o projeto

1. Clone este repositório:

```
git clone https://github.com/seu-usuario/seu-repositorio.git
```

2. Acesse a pasta do projeto:

```
cd seu-repositorio
```

3. Abra o arquivo `index.html` no navegador

---

## ?? Observações

* É necessário possuir uma **chave válida da OpenWeather API**
* No código atual, a chave está definida diretamente no JavaScript:

```js
const apiKey = 'SUA_API_KEY';
```

?? Para produção, o ideal é proteger essa chave em um backend.

---

## ?? Como funciona

1. O usuário digita o nome da cidade
2. O formulário captura o evento de envio
3. A aplicação faz uma requisição `fetch` para a API
4. Os dados retornados são tratados e exibidos na tela
5. Caso haja erro, uma mensagem é exibida ao usuário

---

## ?? Possíveis melhorias

* ?? Buscar localização automática do usuário
* ?? Modo escuro (dark mode)
* ?? Previsão para vários dias
* ?? Suporte a múltiplos idiomas
* ?? Ocultar a chave da API com backend

---

## ?? Licença

Este projeto é de uso livre para fins de estudo e aprendizado.

---

## ????? Autor

Desenvolvido por Anizio Vieira ??