<template>
  <div class="page form-page">
    <h1>Отправить сообщение</h1>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="name">Имя:</label>
        <input type="text" id="name" v-model="store.formName" required>
      </div>

      <div class="form-group">
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="store.formEmail" required>
      </div>

      <div class="form-group">
        <label for="message">Сообщение:</label>
        <textarea id="message" v-model="store.formMessage" rows="4" required></textarea>
      </div>

      <button type="submit">Отправить</button>
    </form>

    <div v-if="store.postSuccess" class="success-msg">
      ✅ Сообщение успешно отправлено!
    </div>
    <div v-if="store.postError" class="error-msg">
      ❌ Ошибка отправки. Попробуйте позже.
    </div>
  </div>
</template>

<script setup>
import { useDataStore } from '@/stores/dataStore'

const store = useDataStore()

const handleSubmit = () => {
  store.submitForm()
}
</script>

<style scoped>
.form-page {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  background: #f4f7fb;
  border-radius: 12px;
}
.form-group {
  margin-bottom: 18px;
}
label {
  display: block;
  font-weight: bold;
  margin-bottom: 5px;
  color: #2c3e50;
}
input, textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
}
button {
  background-color: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  font-size: 1rem;
  border-radius: 8px;
  cursor: pointer;
}
button:hover {
  background-color: #359268;
}
.success-msg {
  margin-top: 20px;
  padding: 10px;
  background: #d4edda;
  color: #155724;
  border-radius: 8px;
}
.error-msg {
  margin-top: 20px;
  padding: 10px;
  background: #f8d7da;
  color: #721c24;
  border-radius: 8px;
}
</style>