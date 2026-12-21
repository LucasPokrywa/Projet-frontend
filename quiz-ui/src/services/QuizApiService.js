import axios from 'axios';
import AuthStorageService from '@/services/AuthStorageService';

const instance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}`,
  json: true,
});

instance.interceptors.request.use((config) => {
  const token = AuthStorageService.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default {
  async call(method, resource, data = null, token = null) {
    var headers = {
      'Content-Type': 'application/json',
    };
    if (token != null) {
      headers.authorization = 'Bearer ' + token;
    }

    return instance({
      method,
      headers: headers,
      url: resource,
      data,
    })
      .then((response) => {
        return { status: response.status, data: response.data };
      })
      .catch((error) => {
        console.error(error);
      });
  },
  async getQuizInfo() {
    const { data } = await instance.get('/quiz-info');
    return data;
  },
  async getQuestion(position) {
    const { data } = await instance.get('/questions', { params: { position } });
    return data;
  },
  async postParticipation(playerName, answers) {
    const { data } = await instance.post('/participations', { playerName, answers });
    return data;
  },
  async login(password) {
    const { data } = await instance.post('/login', { password });
    return data;
  },
  
  async getAllQuestions() {
    const quizInfo = await this.getQuizInfo();
    const questions = [];
    for (let position = 1; position <= quizInfo.size; position++) {
      const { data } = await instance.get('/questions', { params: { position, _: Date.now() } });
      questions.push(data);
    }
    return questions;
  },
  async postQuestion(question) {
    const { data } = await instance.post('/questions', question);
    return data;
  },
  async putQuestion(questionId, question) {
    await instance.put('/questions/' + questionId, question);
  },
  async deleteQuestion(questionId) {
    await instance.delete('/questions/' + questionId);
  },
};