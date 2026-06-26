import { db } from '../database/db';

export const EquipesService = {
  listar: () => db.equipes,
  
  buscarPorId: (id) => db.equipes.find(e => e.id === id),
  
  salvar: (equipe) => {
    if (equipe.id) {
      const index = db.equipes.findIndex(e => e.id === equipe.id);
      if (index !== -1) db.equipes[index] = equipe;
    } else {
      equipe.id = Math.random().toString(36).substring(2, 9);
      db.equipes.push(equipe);
    }
    return equipe;
  },
  
  excluir: (id) => {
    const index = db.equipes.findIndex(e => e.id === id);
    if (index !== -1) db.equipes.splice(index, 1);
  },
  
  pesquisar: (termo) => {
    if (!termo) return db.equipes;
    return db.equipes.filter(e => 
      e.nome.toLowerCase().includes(termo.toLowerCase()) || 
      e.esporte.toLowerCase().includes(termo.toLowerCase())
    );
  }
};