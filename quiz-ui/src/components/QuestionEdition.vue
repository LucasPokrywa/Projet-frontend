<script setup>
import { ref } from 'vue';
import ImageUpload from './ImageUpload.vue';

const NUMBER_OF_ANSWERS = 4;

const props = defineProps({
  question: Object, 
  maxPosition: Number, 
});

const emit = defineEmits(['save-question', 'cancel']);

const buildLocalCopy = () => {
  const answers = [];
  let correctIndex = 0;
  for (let index = 0; index < NUMBER_OF_ANSWERS; index++) {
    const answer = props.question ? props.question.possibleAnswers[index] : null;
    answers.push(answer ? answer.text : '');
    if (answer && answer.isCorrect) {
      correctIndex = index;
    }
  }
  return {
    position: props.question ? props.question.position : props.maxPosition,
    title: props.question ? props.question.title : '',
    text: props.question ? props.question.text : '',
    image: props.question ? props.question.image : '',
    answers: answers,
    correctIndex: correctIndex,
  };
};

const editedQuestion = ref(buildLocalCopy());
const error = ref('');

const imageFileChangedHandler = (b64String) => {
  editedQuestion.value.image = b64String;
};

const saveClickedHandler = () => {
  const edited = editedQuestion.value;
  const position = Number(edited.position);
  if (edited.title.trim() === '' || edited.text.trim() === '') {
    error.value = "Le titre et l'intitulé de la question sont obligatoires.";
    return;
  }
  if (edited.answers.some((answer) => answer.trim() === '')) {
    error.value = 'Les ' + NUMBER_OF_ANSWERS + ' réponses doivent être remplies.';
    return;
  }
  if (!Number.isInteger(position) || position < 1 || position > props.maxPosition) {
    error.value = 'La position doit être un entier entre 1 et ' + props.maxPosition + '.';
    return;
  }
  error.value = '';
  emit('save-question', {
    position: position,
    title: edited.title.trim(),
    text: edited.text.trim(),
    image: edited.image,
    possibleAnswers: edited.answers.map((answer, index) => ({
      text: answer.trim(),
      isCorrect: index === edited.correctIndex,
    })),
  });
};
</script>

<template>
  <div>
    <h2>{{ props.question ? 'Modifier la question' : 'Nouvelle question' }}</h2>

    <label class="form-label">Position (1 à {{ props.maxPosition }})</label>
    <input type="number" class="form-control mb-3" v-model="editedQuestion.position" />

    <label class="form-label">Titre</label>
    <input type="text" class="form-control mb-3" v-model="editedQuestion.title" />

    <label class="form-label">Intitulé</label>
    <input type="text" class="form-control mb-3" v-model="editedQuestion.text" />

    <label class="form-label">Image</label>
    <div class="mb-3">
      <ImageUpload :fileDataUrl="editedQuestion.image" @file-change="imageFileChangedHandler" />
    </div>

    <label class="form-label">Réponses (cochez la bonne réponse)</label>
    <div v-for="(answer, index) in editedQuestion.answers" :key="index" class="input-group mb-2">
      <div class="input-group-text">
        <input
          type="radio"
          name="correctAnswer"
          :value="index"
          v-model="editedQuestion.correctIndex"
        />
      </div>
      <input type="text" class="form-control" v-model="editedQuestion.answers[index]" />
    </div>

    <p v-if="error" class="text-danger">{{ error }}</p>

    <button type="button" class="btn btn-primary me-2" @click="saveClickedHandler">
      Enregistrer
    </button>
    <button type="button" class="btn btn-outline-secondary" @click="emit('cancel')">Annuler</button>
  </div>
</template>