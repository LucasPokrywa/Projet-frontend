<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

import QuestionDisplay from '../components/QuestionDisplay.vue';
import QuizApiService from '../services/QuizApiService';
import ParticipationStorageService from '../services/ParticipationStorageService';

const router = useRouter();

const currentQuestion = ref(null);
const currentQuestionPosition = ref(1);
const totalNumberOfQuestion = ref(0);
const recordedAnswers = ref([]);
const error = ref('');

const loadQuestionByPosition = async (position) => {
  try {
    currentQuestion.value = await QuizApiService.getQuestion(position);
    currentQuestionPosition.value = position;
  } catch (e) {
    error.value = 'La question ' + position + ' ne peut pas être chargée.';
  }
};

const endQuiz = async () => {
  try {
    const playerName = ParticipationStorageService.getPlayerName();
    const participation = await QuizApiService.postParticipation(playerName, recordedAnswers.value);
    ParticipationStorageService.saveParticipationScore(participation.score);
    router.push('/score');
  } catch (e) {
    error.value = "Votre participation n'a pas pu être enregistrée";
  }
};

const answerClickedHandler = async (answerNumber) => {
  recordedAnswers.value.push(answerNumber);
  if (currentQuestionPosition.value < totalNumberOfQuestion.value) {
    await loadQuestionByPosition(currentQuestionPosition.value + 1);
  } else {
    await endQuiz();
  }
};

onMounted(async () => {
  try {
    const quizInfo = await QuizApiService.getQuizInfo();
    totalNumberOfQuestion.value = quizInfo.data.size;
    await loadQuestionByPosition(1);
  } catch (e) {
    error.value = 'API injoignable.';
  }
});
</script>

<template>
  <div class="container py-4">
    <p v-if="error">{{ error }}</p>
    <div v-else-if="currentQuestion">
      <h1>Question {{ currentQuestionPosition }} / {{ totalNumberOfQuestion }}</h1>
      <QuestionDisplay :currentQuestion="currentQuestion" @click-on-answer="answerClickedHandler" />
    </div>
    <p v-else>Chargement…</p>
  </div>
</template>