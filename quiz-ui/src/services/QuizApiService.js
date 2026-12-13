import axios from 'axios';

const instance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}`,
  json: true,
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
};