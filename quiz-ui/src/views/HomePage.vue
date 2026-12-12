<script setup>
import { ref, onMounted } from 'vue';
import quizApiService from '@/services/QuizApiService';
import ScoreBoard from '../components/ScoreBoard.vue';

const registeredScores = ref([]);

onMounted(async () => {
  console.log('Home page mounted');
  const quizInfoApiResult = await quizApiService.getQuizInfo();
  if (quizInfoApiResult) {
    registeredScores.value = quizInfoApiResult.data.scores;
  }
});
</script>

<template>
  <div class="container py-4">
    <h1>Home page</h1>

    <router-link to="/new-quiz" class="btn btn-primary mb-4">Démarrer le quiz !</router-link>

    <h2>Tableau des scores</h2>
    <ScoreBoard :scores="registeredScores" />
  </div>
</template>