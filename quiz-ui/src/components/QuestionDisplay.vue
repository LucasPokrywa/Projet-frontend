
<script setup>
const props = defineProps({
  currentQuestion: {
    type: Object,
    required: true,
  },
  isBusy: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['click-on-answer']);

const answerClickedHandler = (answerNumber) => {
  if (props.isBusy) {
    return;
  }

  emit('click-on-answer', answerNumber);
};
</script>

<template>
  <section class="question-card" v-if="currentQuestion">

    <div class="question-heading">
      <span class="question-category">QUESTION DU QUIZ</span>
      <span class="question-status">À vous de jouer !</span>
    </div>

    <div class="question-content">

      <h2 class="question-title">
        {{ currentQuestion.title }}
      </h2>

      <p class="question-text">
        {{ currentQuestion.text }}
      </p>

      <img
        v-if="currentQuestion.image"
        :src="currentQuestion.image"
        alt="Illustration de la question"
        class="question-image"
      />

    </div>

    <div class="answers-section">

      <h3 class="answers-title">
        Choisissez votre réponse
      </h3>

      <div class="answers-grid">

        <button
          v-for="(answer, index) in currentQuestion.possibleAnswers"
          :key="index"
          type="button"
          class="answer-option"
          :disabled="isBusy"
          @click="answerClickedHandler(index + 1)"
        >

          <span class="answer-letter">
            {{ String.fromCharCode(65 + index) }}
          </span>

          <span class="answer-text">
            {{ answer.text }}
          </span>

          <span class="answer-arrow">›</span>

        </button>

      </div>

    </div>

    <p class="question-instruction">
      Sélectionnez une proposition pour continuer.
    </p>

  </section>
</template>
