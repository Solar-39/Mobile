import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Button, Avatar, Divider, List } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import Cabecalho from '../../Componentes/Cabecalho';
import { EquipesService } from '../../services/EquipesService';

export default function EquipeDetalhesScreen({ route, navigation }) {
  const { id } = route.params;
  const [equipe, setEquipe] = useState(null);

  useFocusEffect(
    React.useCallback(() => {
      setEquipe(EquipesService.buscarPorId(id));
    }, [id])
  );

  const deletar = () => {
    EquipesService.excluir(id);
    navigation.navigate('EquipesList');
  };

  if (!equipe) return null;

  return (
    <View style={styles.container}>
      <Cabecalho title={equipe.nome} goBack={() => navigation.goBack()} />
      <ScrollView style={styles.content}>
        <Card style={styles.card} mode="elevated">
          <Card.Content style={styles.headerCard}>
            <Avatar.Image size={80} source={{ uri: equipe.logo || 'https://via.placeholder.com/100' }} />
            <Text variant="headlineSmall" style={styles.title}>{equipe.nome}</Text>
            <Text variant="bodyLarge" style={styles.subtitle}>{equipe.esporte} ({equipe.modalidade})</Text>
          </Card.Content>
          
          <Divider />
          
          <Card.Content style={styles.bodyCard}>
            <Text variant="titleMedium" style={styles.label}>Técnico:</Text>
            <Text variant="bodyMedium" style={styles.value}>{equipe.tecnico || 'Não informado'}</Text>
            
            <Text variant="titleMedium" style={styles.label}>Integrantes:</Text>
            <Text variant="bodyMedium" style={styles.value}>{equipe.jogadores || 'Nenhum jogador cadastrado'}</Text>
          </Card.Content>

          <Card.Actions style={styles.actions}>
            <Button icon="delete" mode="outlined" textColor="red" onPress={deletar}>Excluir</Button>
            <Button icon="pencil" mode="contained" buttonColor="#6200ee" onPress={() => navigation.navigate('EquipeForm', { id })}>Editar</Button>
          </Card.Actions>
        </Card>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { padding: 16 },
  card: { backgroundColor: '#fff', borderRadius: 12 },
  headerCard: { alignItems: 'center', paddingVertical: 20 },
  title: { marginTop: 12, fontWeight: 'bold' },
  subtitle: { color: '#666' },
  bodyCard: { paddingVertical: 16 },
  label: { fontWeight: 'bold', marginTop: 12, color: '#333' },
  value: { color: '#555', marginTop: 4 },
  actions: { justifyContent: 'space-between', padding: 16 }
});