<script setup>
const props = defineProps({
  questions: Array,
});

const emit = defineEmits(['show-question', 'edit-question', 'delete-question', 'create-question']);
</script>

<template>
  <div>
    <button type="button" class="btn btn-primary mb-3" @click="emit('create-question')">
      Ajouter une question
    </button>

    <p v-if="!props.questions || props.questions.length === 0">Aucune question pour le moment.</p>
    <table v-else class="table align-middle">
      <thead>
        <tr>
          <th>Position</th>
          <th>Titre</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="question in props.questions" :key="question.id">
          <td>{{ question.position }}</td>
          <td>{{ question.title }}</td>
          <td>
            <button
              type="button"
              class="btn btn-outline-secondary btn-sm me-2"
              @click="emit('show-question', question)"
            >
              Voir
            </button>
            <button
              type="button"
              class="btn btn-outline-primary btn-sm me-2"
              @click="emit('edit-question', question)"
            >
              Modifier
            </button>
            <button
              type="button"
              class="btn btn-outline-danger btn-sm"
              @click="emit('delete-question', question)"
            >
              Supprimer
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>