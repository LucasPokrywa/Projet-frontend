<script setup>
import { ref, onMounted, watch } from 'vue';
const emit = defineEmits(['file-change']);
const props = defineProps(['fileDataUrl']);
const isSaving = ref(false);
const fileReader = new FileReader();
const fileInput = ref(null);
const file = ref(null);
const currentDataUrl = ref(props.fileDataUrl || '');

watch(
  () => props.fileDataUrl,
  (newValue, oldValue) => {
    if (newValue !== oldValue) {
      currentDataUrl.value = newValue;
    }
  }
);

onMounted(() => {
  fileReader.addEventListener(
    'load',
    () => {
      // fileReader holds a b64 string of the image
      currentDataUrl.value = fileReader.result;
      isSaving.value = false;
      emit('file-change', currentDataUrl.value);
    },
    false
  );
});

function fileChange(event) {
  isSaving.value = true;
  const input = event.target;
  // pick the first file uploaded
  file.value = input.files[0];
  // set the file into the file reader
  // (next step is in the load eventListener defined in onMounted)
  fileReader.readAsDataURL(file.value);
}

function clickRemoveImageHandler() {
  file.value = null;
  emit('file-change', '');
  if (fileInput.value) {
    fileInput.value.value = '';
  }
}
</script>

<template>
  <input
    tabindex="-1"
    type="file"
    name="uploadInput"
    :disabled="isSaving"
    @change="fileChange"
    accept="image/jpeg, image/png, image/gif"
    class="input-file"
    ref="fileInput"
  />
  <a class="remove-link" href="#" v-if="currentDataUrl" @click="clickRemoveImageHandler"
    >Supprimer l'image</a
  >
</template>

<style scoped>
.remove-link {
  display: block;
}
</style>