<script setup>
import { ref, onMounted } from 'vue';
import quizApiService from '@/services/QuizApiService';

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
  <div>
    <h1>Home page</h1>

    <router-link to="/new-quiz">Démarrer le quiz !</router-link>

    <h2>Tableau des scores</h2>
    <div>
      <div v-for="(scoreEntry, index) in registeredScores" v-bind:key="index">
        {{ scoreEntry.playerName }} - {{ scoreEntry.score }}
      </div>
    </div>
    <p v-if="registeredScores.length === 0">Aucun score enregistré pour le moment.</p>
  </div>
</template>
