import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, HelperText } from 'react-native-paper';
import Cabecalho from '../../Componentes/Cabecalho';
import { EquipesService } from '../../services/EquipesService';

export default function EquipeFormScreen({ route, navigation }) {
  const { id } = route.params || {};
  const [nome, setNome] = useState('');
  const [esporte, setEsporte] = useState('');
  const [modalidade, setModalidade] = useState('');
  const [tecnico, setTecnico] = useState('');
  const [logo, setLogo] = useState('');
  const [jogadores, setJogadores] = useState('');

  useEffect(() => {
    if (id) {
      const equipe = EquipesService.buscarPorId(id);
      if (equipe) {
        setNome(equipe.nome);
        setEsporte(equipe.esporte);
        setModalidade(equipe.modalidade);
        setTecnico(equipe.tecnico);
        setLogo(equipe.logo);
        setJogadores(equipe.jogadores);
      }
    }
  }, [id]);

  const salvar = () => {
    if (!nome || !esporte) return;
    EquipesService.salvar({ id, nome, esporte, modalidade, tecnico, logo, jogadores });
    navigation.navigate('EquipesList');
  };

  return (
    <View style={styles.container}>
      <Cabecalho title={id ? "Editar Equipe" : "Nova Equipe"} goBack={() => navigation.goBack()} />
      <ScrollView style={styles.form}>
        <TextInput label="Nome da Equipe" value={nome} onChangeText={setNome} mode="outlined" style={styles.input} />
        <TextInput label="Esporte (Ex: Futsal, Vôlei)" value={esporte} onChangeText={setEsporte} mode="outlined" style={styles.input} />
        <TextInput label="Modalidade (Ex: Masculino, Feminino)" value={modalidade} onChangeText={setModalidade} mode="outlined" style={styles.input} />
        <TextInput label="Técnico / Responsável" value={tecnico} onChangeText={setTecnico} mode="outlined" style={styles.input} />
        <TextInput label="URL da Logo/Imagem" value={logo} onChangeText={setLogo} mode="outlined" style={styles.input} />
        <TextInput 
          label="Jogadores (separados por vírgula)" 
          value={jogadores} 
          onChangeText={setJogadores} 
          mode="outlined" 
          multiline
          numberOfLines={3}
          style={styles.input} 
        />
        
        <Button mode="contained" onPress={salvar} style={styles.button} buttonColor="#6200ee">
          Salvar Equipe
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  form: { padding: 16 },
  input: { marginBottom: 12 },
  button: { marginTop: 16, paddingVertical: 4 },
});