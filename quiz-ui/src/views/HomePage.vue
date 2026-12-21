<script setup>
import { ref, onMounted } from 'vue';
import QuizApiService from '@/services/QuizApiService';

const registeredScores = ref([]);
const error = ref('');

onMounted(async () => {
  console.log('Home page crée');
  try {
    const quizInfo = await QuizApiService.getQuizInfo();
    registeredScores.value = quizInfo.scores;
  } catch (e) {
    console.error(e);
    error.value = 'Impossible de charger les scores.';
  }
});
</script>

<template>
  <div class="container py-4">
    <h1>Home page</h1>

    <router-link to="/new-quiz" class="btn btn-primary mb-4">Démarrer le quiz !</router-link>

    <h2>Tableau des scores</h2>
    <p v-if="error">{{ error }}</p>
    <ul v-else-if="registeredScores.length > 0" class="list-group">
      <li
        v-for="(scoreEntry, index) in registeredScores"
        :key="index"
        class="list-group-item d-flex justify-content-between"
      >
        <span>{{ index + 1 }}. {{ scoreEntry.playerName }}</span>
        <strong>{{ scoreEntry.score }}</strong>
      </li>
    </ul>
    <p v-else>Aucun score enregistré pour le moment.</p>
  </div>
</template>