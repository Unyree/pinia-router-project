import { defineStore } from 'pinia'

export const useDataStore = defineStore('data', {
  state: () => ({
    // данные с GET-запроса
    apiData: null,
    // поля формы
    formName: '',
    formEmail: '',
    formMessage: '',
    // статус отправки
    postSuccess: false,
    postError: false,
  }),

  actions: {
    // 1. Получение данных с API (GET)
    async fetchData() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json()
        this.apiData = data
      } catch (error) {
        console.error('Ошибка загрузки:', error)
        this.apiData = []
      }
    },

    // 2. Отправка данных формы (POST)
    async submitForm() {
      this.postSuccess = false
      this.postError = false

      const payload = {
        name: this.formName,
        email: this.formEmail,
        message: this.formMessage,
      }
      console.log('Отправляемый объект:', payload);

      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })

        if (response.ok) {
          this.postSuccess = true
          // Очистка полей
          this.formName = ''
          this.formEmail = ''
          this.formMessage = ''
        } else {
          this.postError = true
        }
      } catch (error) {
        console.error('Ошибка отправки:', error)
        this.postError = true
      }
    },
  },
})