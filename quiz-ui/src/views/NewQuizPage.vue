<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import participationStorageService from '@/services/ParticipationStorageService';

const router = useRouter();
const username = ref('');

function launchNewQuiz() {
  console.log('Launch new quiz with', username.value);
  participationStorageService.savePlayerName(username.value);
  router.push('/questions');
}
</script>

<template>
  <p>Saisissez votre nom :</p>
  <input type="text" placeholder="Nom du joueur" v-model="username" />
  <button type="button" @click="launchNewQuiz">GO!</button>
</template>
