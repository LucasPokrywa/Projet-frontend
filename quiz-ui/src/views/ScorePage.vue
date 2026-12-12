<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import QuizApiService from '@/services/QuizApiService';
import ParticipationStorageService from '@/services/ParticipationStorageService';
import ScoreBoard from '../components/ScoreBoard.vue';

const router = useRouter();

const playerName = ref('');
const score = ref(null);
const totalNumberOfQuestion = ref(0);
const registeredScores = ref([]);
const error = ref('');

const rank = computed(() => {
  return registeredScores.value.filter((entry) => entry.score > score.value).length + 1;
});

const backToHome = () => {
  ParticipationStorageService.clear();
  router.push('/');
};

onMounted(async () => {
  playerName.value = ParticipationStorageService.getPlayerName();
  score.value = ParticipationStorageService.getParticipationScore();

  if (score.value === null) {
    error.value = "Aucun score à afficher : participez d'abord au quiz.";
    return;
  }

  try {
    const quizInfo = await QuizApiService.getQuizInfo();
    totalNumberOfQuestion.value = quizInfo.data.size;
    registeredScores.value = quizInfo.data.scores;
  } catch (e) {
    error.value = 'Impossible de charger le classement.';
  }
});
</script>

<template>
  <div class="container py-4">
    <h1>Votre score</h1>

    <p v-if="error">{{ error }}</p>
    <div v-else-if="score !== null">
      <p>
        {{ playerName }}, vous avez obtenu <strong>{{ score }} / {{ totalNumberOfQuestion }}</strong>.
      </p>
      <p>Classement : {{ rank }} sur {{ registeredScores.length }} participations.</p>

      <h2>Meilleurs scores</h2>
      <ScoreBoard :scores="registeredScores" />
    </div>
    <p v-else>Chargement…</p>

    <button type="button" class="btn btn-primary mt-3" @click="backToHome">
      Retour à la Home page
    </button>
  </div>
</template>