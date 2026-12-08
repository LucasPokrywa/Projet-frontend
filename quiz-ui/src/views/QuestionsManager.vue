<script setup>
import {ref, onMounted} from 'vue';

import QuestionDisplay from '../components/QuestionDisplay.vue';
import QuizApiService from '../services/QuizApiService';

const currentQuestion =ref(null);
const currentQuestionPosition =ref(1);
const totalNumberOfQuestion =ref(0);
const recordedAnswers =ref([]);

const quizFinished =ref(false);
const error =ref('');

const loadQuestionByPosition =async (position) =>{
  try{
      currentQuestion.value =await QuizApiService.getQuestion(position);
      currentQuestionPosition.value =position;
  }catch (e) {
    error.value = 'La question ne peut etre charger' + position + '.';
  }

};

const answerClickedHandler =async (answerNumber) => {
  recordedAnswers.value.push(answerNumber);
  if (currentQuestionPosition.value < totalNumberOfQuestion.value){
    await loadQuestionByPosition(currentQuestionPosition.value + 1);
  }else{
    await endQuiz();
  }
};

onMounted(async () => {
  try{
    const quizInfo=await QuizApiService.getQuizInfo();
    totalNumberOfQuestion.value =quizInfo.data.size;
    await loadQuestionByPosition(1);
  }catch(e){
    error.value ="API injoignable.";
  }
});
</script>

<template>
 <div class="container py-4">
  <p v-if="error">{{ error }} </p>
  <p v-else-if="quizFinished">Quiz terminé !</p>
  <div v-else-if="currentQuestion">
    <h1>Question {{ currentQuestionPosition }}/{{ totalNumberOfQuestion }}</h1>
    <QuestionDisplay :currentQuestion="currentQuestion" @click-on-answer="answerClickedHandler" />
  </div>
  <p v-else>Chargement...</p>
 </div>
</template>
