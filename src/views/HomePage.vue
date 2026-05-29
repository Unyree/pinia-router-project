<template>
  <div class="page home">
    <h1>Добро пожаловать в SPA-проект!</h1>
    <p>Это приложение создано с использованием <strong>Vue 3</strong>, <strong>Pinia</strong> и <strong>Vue Router</strong>.</p>
    <p>Здесь вы можете:</p>
    <ul>
      <li>Узнать общую информацию (эта страница)</li>
      <li>Посмотреть данные, загруженные с API</li>
      <li>Отправить форму через POST-запрос</li>
    </ul>
    <h2>О технологии Vue</h2>
    <p>Vue.js — прогрессивный JavaScript-фреймворк для создания пользовательских интерфейсов. Он прост в освоении, но мощный для создания сложных приложений.</p>
  </div>
</template>

<style scoped>
.home {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
h1 { color: #42b983; }
h2 { color: #2c3e50; margin-top: 20px; }
ul { margin: 10px 0 20px 20px; }
</style>