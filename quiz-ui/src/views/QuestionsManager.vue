
<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';

import QuestionDisplay from '../components/QuestionDisplay.vue';
import QuizProgress from '../components/QuizProgress.vue';

import QuizApiService from '@/services/QuizApiService';
import ParticipationStorageService from '@/services/ParticipationStorageService';

const router = useRouter();

const currentQuestion = ref(null);
const currentQuestionPosition = ref(1);
const totalNumberOfQuestion = ref(0);
const playerName = ref(ParticipationStorageService.getPlayerName());

const recordedAnswers = ref([]);
const isBusy = ref(false);
const error = ref('');

const loadQuestionByPosition = async (position) => {
  try {
    currentQuestion.value = await QuizApiService.getQuestion(position);
    currentQuestionPosition.value = position;
  } catch (e) {
    console.error(e);
    error.value = 'La question ' + position + ' ne peut pas être chargée.';
  }
};

const endQuiz = async () => {
  if (!playerName.value) {
    error.value = 'Le nom du joueur est manquant : retournez à la page de démarrage du quiz.';
    return;
  }

  try {
    const participation = await QuizApiService.postParticipation(
      playerName.value,
      recordedAnswers.value
    );

    ParticipationStorageService.saveParticipationScore(participation.score);

    router.push('/score');
  } catch (e) {
    console.error(e);
    error.value = "Votre participation n'a pas pu être enregistrée.";
  }
};

const answerClickedHandler = async (answerNumber) => {
  if (isBusy.value) {
    return;
  }

  isBusy.value = true;

  recordedAnswers.value.push(answerNumber);

  if (currentQuestionPosition.value < totalNumberOfQuestion.value) {
    await loadQuestionByPosition(currentQuestionPosition.value + 1);
  } else {
    await endQuiz();
  }

  isBusy.value = false;
};

onMounted(async () => {
  try {
    const quizInfo = await QuizApiService.getQuizInfo();

    totalNumberOfQuestion.value = quizInfo.size;

    await loadQuestionByPosition(1);
  } catch (e) {
    console.error(e);
    error.value = 'API injoignable.';
  }
});
</script>

<template>
  <div class="quiz-page">

    <section class="quiz-introduction">

      <span class="quiz-eyebrow">TESTEZ VOS CONNAISSANCES</span>

      <h1>Jouez au quiz maintenant</h1>

      <p>
        Répondez aux questions et découvrez votre score.
      </p>

      <div class="quiz-player">
        <span class="player-avatar">👤</span>

        <span>
          Joueur :
          <strong>{{ playerName || 'Invité' }}</strong>
        </span>
      </div>

    </section>

    <section class="quiz-container">

      <div v-if="error" class="quiz-error" role="alert">
        <strong>Une erreur est survenue</strong>
        <p>{{ error }}</p>
      </div>

      <div v-else-if="currentQuestion">

        <QuizProgress
          :currentQuestionPosition="currentQuestionPosition"
          :totalNumberOfQuestion="totalNumberOfQuestion"
        />

        <QuestionDisplay
          :currentQuestion="currentQuestion"
          :isBusy="isBusy"
          @click-on-answer="answerClickedHandler"
        />

      </div>

      <div v-else class="quiz-loading">
        <div class="loading-spinner"></div>
        <p>Chargement de votre quiz...</p>
      </div>

    </section>

    <section class="quiz-information">

      <h2>À propos de ce quiz</h2>

      <p>
        Testez vos connaissances à travers différentes questions.
        Chaque bonne réponse vous rapproche du meilleur score !
      </p>

    </section>

  </div>
</template>
