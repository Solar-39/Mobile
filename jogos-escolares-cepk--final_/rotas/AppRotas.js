import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import DashboardScreen from '../telas/dashboard/DashboardScreen';
import EquipesScreen from '../telas/equipes/EquipesScreen';
import EquipeFormScreen from '../telas/equipes/EquipeFormScreen';
import EquipeDetalhesScreen from '../telas/equipes/EquipeDetalhesScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function EquipesStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="EquipesList" component={EquipesScreen} />
      <Stack.Screen name="EquipeForm" component={EquipeFormScreen} />
      <Stack.Screen name="EquipeDetalhes" component={EquipeDetalhesScreen} />
    </Stack.Navigator>
  );
}

export default function AppRotas() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: '#6200ee' }}>
      <Tab.Screen 
        name="Dashboard" 
        component={DashboardScreen} 
        options={{
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="view-dashboard" color={color} size={size} />
        }}
      />
      <Tab.Screen 
        name="Gerenciar Equipes" 
        component={EquipesStack} 
        options={{
          tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="account-group" color={color} size={size} />
        }}
      />
    </Tab.Navigator>
  );
}