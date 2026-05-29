<template>
  <div class="page api">
    <h1>Список пользователей (JSONPlaceholder)</h1>
    <div v-if="!store.apiData" class="loading">Загрузка...</div>
    <ul v-else class="user-list">
      <li v-for="user in store.apiData" :key="user.id">
        <strong>{{ user.name }}</strong> ({{ user.email }})<br>
        <small>Город: {{ user.address.city }}, телефон: {{ user.phone }}</small>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useDataStore } from '@/stores/dataStore'

const store = useDataStore()

onMounted(() => {
  // Если данные ещё не загружены – загружаем
  if (!store.apiData) {
    store.fetchData()
  }
})
</script>

<style scoped>
.api {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
.user-list {
  list-style: none;
  padding: 0;
}
.user-list li {
  background: #fff;
  border-left: 4px solid #42b983;
  margin: 12px 0;
  padding: 12px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}
.loading {
  text-align: center;
  font-style: italic;
  color: #666;
}
</style>