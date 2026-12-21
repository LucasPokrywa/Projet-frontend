<script setup>
const props = defineProps({
  question: Object,
});

const emit = defineEmits(['edit-question', 'back']);
</script>

<template>
  <div v-if="props.question">
    <h2>{{ props.question.title }}</h2>
    <p>Position : {{ props.question.position }}</p>
    <p>{{ props.question.text }}</p>

    <img v-if="props.question.image" :src="props.question.image" class="img-fluid mb-3" />

    <ul class="list-group mb-3">
      <li
        v-for="(answer, index) in props.question.possibleAnswers"
        :key="index"
        class="list-group-item"
      >
        {{ answer.text }}
        <span v-if="answer.isCorrect" class="badge bg-success ms-2">Bonne réponse</span>
      </li>
    </ul>

    <button type="button" class="btn btn-primary me-2" @click="emit('edit-question')">
      Modifier
    </button>
    <button type="button" class="btn btn-outline-secondary" @click="emit('back')">Retour</button>
  </div>
</template>