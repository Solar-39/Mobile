export const db = {
  equipes: [
    {
      id: '1',
      nome: 'Tubarões do CEPK',
      esporte: 'Futsal',
      modalidade: 'Masculino',
      tecnico: 'Prof. Carlos',
      logo: 'https://via.placeholder.com/100',
      jogadores: 'Gabriel, Lucas, Matheus, Pedro, João',
    },
    {
      id: '2',
      nome: 'Fênix CEPK',
      esporte: 'Vôlei',
      modalidade: 'Feminino',
      tecnico: 'Profa. Ana',
      logo: 'https://via.placeholder.com/100',
      jogadores: 'Mariana, Beatriz, Julia, Clara, Sofia',
    }
  ],
  partidas: [
    { id: '1', equipeA: 'Tubarões do CEPK', equipeB: 'Visitante A', data: '25/06 - 14:00' },
    { id: '2', equipeA: 'Fênix CEPK', equipeB: 'Visitante B', data: '26/06 - 15:30' },
  ]
};