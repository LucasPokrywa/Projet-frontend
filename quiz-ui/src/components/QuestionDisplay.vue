<script setup>
const props = defineProps({
    currentQuestions: Object,
});

const emit= defineEmits(['click-on-answer']);


const answerClickerHandler=(answerNumber) => {
    emit('click-on-answer', answerNumber);
};
</script>

<template>
    <div v-if="props.currentQuestion">
        <h2>{{  props.currentQuestion.title }}</h2>
        <p>{{ props.currentQuestions.text }}</p>

        <img v-if="props.currentQuestion.image" :src="props.currentQuestion.image" />

        <ul>
            <li v-for="(answer,index) in props.currentQuestion.possibleAnswer"
            :key="index" @click="answerClickedHandler(index +1)">
            {{ answer.text }}
        </li>
        </ul>
        </div>
</template>