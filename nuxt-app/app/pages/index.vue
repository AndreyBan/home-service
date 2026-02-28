<script setup lang="ts">
import type { IRespHomeList, IResponse, IUserCreate } from '#shared/types'

const { data } = await useFetch<IResponse<IRespHomeList[]>>('/api/home/list')
const addresses = data.value?.data

const formData = reactive<IUserCreate>({
    name: '',
    lastname: '',
    surname: '',
    phone: '',
    room: null,
    homeId: null,
    password: ''
})
async function createUser() {
    await $fetch('/api/user/create', {
        method: 'POST',
        body: JSON.stringify(formData)
    })
}
</script>
<template>
    <select v-model="formData.homeId" name="homeId">
        <option :value="null" selected>Адрес</option>
        <option v-for="value in addresses" :value="value.id"> {{ value.address }}</option>
    </select>
    <form @submit.prevent="createUser">
        <input v-model="formData.lastname" type="text" name="lastname" placeholder="Фамилия" />
        <input v-model="formData.name" type="text" name="name" placeholder="Имя" />
        <input v-model="formData.surname" type="text" name="surname" placeholder="Отчество"  />
        <input v-model="formData.phone" type="text" name="phone" placeholder="Телефон" />
        <input v-model.number="formData.room" type="text" name="room" placeholder="Номер квартиры" />
        <input v-model.number="formData.password" type="text" name="room" placeholder="Пароль" />

        <button type="submit">Зарегистрироваться</button>
    </form>
</template>