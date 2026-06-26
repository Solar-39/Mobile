import React, { useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Searchbar, FAB, List, Avatar, IconButton } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import Cabecalho from '../../Componentes/Cabecalho';
import { EquipesService } from '../../services/EquipesService';

export default function EquipesScreen({ navigation }) {
  const [pesquisa, setPesquisa] = useState('');
  const [equipes, setEquipes] = useState([]);

  const carregarEquipes = () => {
    setEquipes(EquipesService.pesquisar(pesquisa));
  };

  useFocusEffect(
    React.useCallback(() => {
      carregarEquipes();
    }, [pesquisa])
  );

  return (
    <View style={styles.container}>
      <Cabecalho title="Equipes" />
      <Searchbar
        placeholder="Pesquisar equipes ou esportes..."
        onChangeText={setPesquisa}
        value={pesquisa}
        style={styles.search}
      />
      
      <FlatList
        data={equipes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <List.Item
            title={item.nome}
            description={`${item.esporte} - ${item.modalidade}`}
            left={() => <Avatar.Image size={48} source={{ uri: item.logo || 'https://via.placeholder.com/100' }} />}
            right={(props) => (
              <IconButton 
                icon="chevron-right" 
                onPress={() => navigation.navigate('EquipeDetalhes', { id: item.id })}
              />
            )}
            style={styles.item}
            onPress={() => navigation.navigate('EquipeDetalhes', { id: item.id })}
          />
        )}
      />

      <FAB
        icon="plus"
        style={styles.fab}
        color="#fff"
        onPress={() => navigation.navigate('EquipeForm', {})}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  search: { margin: 16, backgroundColor: '#fff' },
  item: { backgroundColor: '#fff', marginHorizontal: 16, marginBottom: 8, borderRadius: 8, elevation: 1 },
  fab: { position: 'absolute', margin: 16, right: 0, bottom: 0, backgroundColor: '#6200ee' },
});