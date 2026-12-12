<script setup>
const props = defineProps({
    currentQuestion: Object,
});

const emit= defineEmits(['click-on-answer']);


const answerClickedHandler=(answerNumber) => {
    emit('click-on-answer', answerNumber);
};
</script>

<template>
    <div v-if="props.currentQuestion">
        <h2>{{  props.currentQuestion.title }}</h2>
        <p>{{ props.currentQuestion.text }}</p>

        <img v-if="props.currentQuestion.image" :src="props.currentQuestion.image" />

        <ul>
            <li v-for="(answer,index) in props.currentQuestion.possibleAnswers"
            :key="index" @click="answerClickedHandler(index +1)">
            {{ answer.text }}
        </li>
        </ul>
        </div>
</template>