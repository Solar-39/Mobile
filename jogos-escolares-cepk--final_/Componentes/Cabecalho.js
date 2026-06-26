import React from 'react';
import { Appbar } from 'react-native-paper';

export default function Cabecalho({ title, goBack }) {
  return (
    <Appbar.Header style={{ backgroundColor: '#6200ee' }}>
      {goBack && <Appbar.BackAction onPress={goBack} color="#fff" />}
      <Appbar.Content title={title} titleStyle={{ color: '#fff' }} />
    </Appbar.Header>
  );
}