import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, List, Avatar } from 'react-native-paper';
import { useFocusEffect } from '@react-navigation/native';
import Cabecalho from '../../Componentes/Cabecalho';
import { db } from '../../database/db';

export default function DashboardScreen() {
  const [metrics, setMetrics] = useState({ equipes: 0, jogadores: 0, partidas: 0 });

  useFocusEffect(
    React.useCallback(() => {
      const totalEquipes = db.equipes.length;
      const totalJogadores = db.equipes.reduce((acc, eq) => acc + (eq.jogadores ? eq.jogadores.split(',').length : 0), 0);
      setMetrics({ equipes: totalEquipes, jogadores: totalJogadores, partidas: db.partidas.length });
    }, [])
  );

  return (
    <View style={styles.container}>
      <Cabecalho title="Jogos Escolares CEPK" />
      <ScrollView style={styles.content}>
        <View style={styles.grid}>
          <Card style={styles.card} mode="outlined">
            <Card.Content>
              <Text variant="titleMedium">Equipes</Text>
              <Text variant="displaySmall" style={styles.num}>{metrics.equipes}</Text>
            </Card.Content>
          </Card>
          <Card style={styles.card} mode="outlined">
            <Card.Content>
              <Text variant="titleMedium">Jogadores</Text>
              <Text variant="displaySmall" style={styles.num}>{metrics.jogadores}</Text>
            </Card.Content>
          </Card>
        </View>

        <Card style={styles.fullCard} mode="outlined">
          <Card.Content>
            <Text variant="titleMedium">Total de Partidas</Text>
            <Text variant="displaySmall" style={styles.num}>{metrics.partidas}</Text>
          </Card.Content>
        </Card>

        <Text variant="titleLarge" style={styles.sectionTitle}>Próximos Jogos</Text>
        {db.partidas.map(partida => (
          <List.Item
            key={partida.id}
            title={`${partida.equipeA} vs ${partida.equipeB}`}
            description={`Data/Hora: ${partida.data}`}
            left={props => <List.Icon {...props} icon="calendar-clock" />}
            style={styles.listItem}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  content: { padding: 16 },
  grid: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  card: { width: '48%', backgroundColor: '#fff' },
  fullCard: { marginBottom: 24, backgroundColor: '#fff' },
  num: { fontWeight: 'bold', color: '#6200ee', marginTop: 8 },
  sectionTitle: { marginBottom: 12, fontWeight: 'bold' },
  listItem: { backgroundColor: '#fff', marginBottom: 8, borderRadius: 8 },
});