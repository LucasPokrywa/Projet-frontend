<script setup>
import { ref, onMounted } from 'vue';
import QuestionsList from '../components/QuestionsList.vue';
import QuestionAdminDisplay from '../components/QuestionAdminDisplay.vue';
import QuestionEdition from '../components/QuestionEdition.vue';
import QuizApiService from '@/services/QuizApiService';
import AuthStorageService from '@/services/AuthStorageService';

const token = ref(AuthStorageService.getToken());
const password = ref('');
const questions = ref([]);
const adminMode = ref('list'); // 'list', 'detail', 'edit' ou 'create'
const selectedQuestion = ref(null);
const isLoading = ref(false);
const error = ref('');

const logout = () => {
  AuthStorageService.clear();
  token.value = null;
  questions.value = [];
  selectedQuestion.value = null;
  adminMode.value = 'list';
};

const handleError = (e, message) => {
  console.error(e);
  if (e.response && e.response.status === 401) {
    logout();
    error.value = 'Votre session a expiré, veuillez vous reconnecter.';
  } else {
    error.value = message;
  }
};

const loadQuestions = async () => {
  isLoading.value = true;
  try {
    questions.value = await QuizApiService.getAllQuestions();
  } catch (e) {
    handleError(e, 'Impossible de charger les questions.');
  }
  isLoading.value = false;
};

const login = async () => {
  if (password.value === '') {
    error.value = 'Veuillez saisir le mot de passe.';
    return;
  }
  try {
    const loginResult = await QuizApiService.login(password.value);
    AuthStorageService.saveToken(loginResult.token);
    token.value = loginResult.token;
    password.value = '';
    error.value = '';
    await loadQuestions();
  } catch (e) {
    console.error(e);
    if (e.response && e.response.status === 401) {
      error.value = 'Mot de passe incorrect.';
    } else {
      error.value = 'Connexion impossible.';
    }
  }
};

const backToList = () => {
  selectedQuestion.value = null;
  adminMode.value = 'list';
};

const showQuestion = (question) => {
  selectedQuestion.value = question;
  adminMode.value = 'detail';
};

const editQuestion = (question) => {
  selectedQuestion.value = question;
  adminMode.value = 'edit';
};

const createQuestion = () => {
  selectedQuestion.value = null;
  adminMode.value = 'create';
};

const saveQuestion = async (editedQuestion) => {
  try {
    if (adminMode.value === 'create') {
      await QuizApiService.postQuestion(editedQuestion);
    } else {
      await QuizApiService.putQuestion(selectedQuestion.value.id, editedQuestion);
    }
    error.value = '';
    await loadQuestions();
    backToList();
  } catch (e) {
    handleError(e, "La question n'a pas pu être enregistrée.");
  }
};

const deleteQuestion = async (question) => {
  if (!window.confirm('Supprimer la question « ' + question.title + ' » ?')) {
    return;
  }
  try {
    await QuizApiService.deleteQuestion(question.id);
    error.value = '';
    await loadQuestions();
  } catch (e) {
    handleError(e, "La question n'a pas pu être supprimée.");
  }
};

onMounted(async () => {
  if (token.value) {
    await loadQuestions();
  }
});
</script>

<template>
  <div class="container py-4">
    <h1>Administration</h1>

    <p v-if="error" class="text-danger">{{ error }}</p>

    <div v-if="!token">
      <p>Saisissez le mot de passe administrateur :</p>
      <input
        type="password"
        class="form-control mb-3"
        placeholder="Mot de passe"
        v-model="password"
        @keyup.enter="login"
      />
      <button type="button" class="btn btn-primary" @click="login">Connexion</button>
    </div>

    <div v-else>
      <button type="button" class="btn btn-outline-secondary btn-sm mb-3" @click="logout">
        Se déconnecter
      </button>

      <p v-if="isLoading">Chargement…</p>
      <QuestionsList
        v-else-if="adminMode === 'list'"
        :questions="questions"
        @show-question="showQuestion"
        @edit-question="editQuestion"
        @delete-question="deleteQuestion"
        @create-question="createQuestion"
      />
      <QuestionAdminDisplay
        v-else-if="adminMode === 'detail'"
        :question="selectedQuestion"
        @edit-question="editQuestion(selectedQuestion)"
        @back="backToList"
      />
      <QuestionEdition
        v-else
        :question="selectedQuestion"
        :maxPosition="adminMode === 'create' ? questions.length + 1 : questions.length"
        @save-question="saveQuestion"
        @cancel="backToList"
      />
    </div>
  </div>
</template>