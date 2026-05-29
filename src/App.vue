<template>
  <div id="app">
    <nav class="navbar">
      <router-link to="/">Главная</router-link>
      <router-link to="/api">API-данные</router-link>
      <router-link to="/form">Форма</router-link>
    </nav>
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #eef2f3;
}
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.navbar {
  background: #2c3e50;
  padding: 1rem;
  text-align: center;
}
.navbar a {
  color: white;
  text-decoration: none;
  margin: 0 15px;
  font-weight: bold;
  padding: 5px 10px;
  border-radius: 20px;
  transition: background 0.3s;
}
.navbar a:hover {
  background: #42b983;
}
.navbar a.router-link-active {
  background: #42b983;
}
.content {
  flex: 1;
  padding: 20px;
}
</style>