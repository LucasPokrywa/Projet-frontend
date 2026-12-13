
<script setup>
import { computed } from 'vue';

const props = defineProps({
  currentQuestionPosition: {
    type: Number,
    required: true,
  },
  totalNumberOfQuestion: {
    type: Number,
    required: true,
  },
});

const progressPercentage = computed(() => {
  if (props.totalNumberOfQuestion <= 0) {
    return 0;
  }

  return Math.min(
    100,
    (props.currentQuestionPosition / props.totalNumberOfQuestion) * 100
  );
});
</script>

<template>
  <section class="quiz-progress">

    <div class="progress-information">
      <span class="progress-label">Progression du quiz</span>

      <span class="progress-counter">
        {{ currentQuestionPosition }} /
        {{ totalNumberOfQuestion }}
      </span>
    </div>

    <div
      class="progress-track"
      role="progressbar"
      :aria-valuenow="progressPercentage"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-label="`Progression : ${currentQuestionPosition} sur ${totalNumberOfQuestion}`"
    >
      <div
        class="progress-fill"
        :style="{ width: progressPercentage + '%' }"
      ></div>
    </div>

    <p class="progress-percentage">
      {{ Math.round(progressPercentage) }} % terminé
    </p>

  </section>
</template>
