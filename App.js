
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { onAuthStateChanged } from 'firebase/auth';

import { auth } from './src/services/firebase';

import LoginScreen from './src/screens/LoginScreen';
import CadastroScreen from './src/screens/CadastroScreen';
import HomeScreen from './src/screens/HomeScreen';
import CatalogoScreen from './src/screens/CatalogoScreen';
import MeusProdutosScreen from './src/screens/MeusProdutosScreen';
import CadastroProdutoScreen from './src/screens/CadastroProdutoScreen';
import SobreScreen from './src/screens/SobreScreen';
import DetalhesProdutoScreen from './src/screens/DetalhesProdutoScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUsuario(user);
      setCarregando(false);
    });

    return unsubscribe;
  }, []);

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#245C38" />
        <Text>Carregando Feira em Dia...</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#245C38' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: '#F5F8F3' },
        }}
      >
        {!usuario ? (
          <>
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{ headerShown: false }}
            />

            <Stack.Screen
              name="Cadastro"
              component={CadastroScreen}
              options={{ title: 'Criar conta' }}
            />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ headerShown: false }}
            />

            <Stack.Screen
              name="Catalogo"
              component={CatalogoScreen}
              options={{ title: 'Produtos disponíveis' }}
            />

            <Stack.Screen
              name="MeusProdutos"
              component={MeusProdutosScreen}
              options={{ title: 'Meus produtos' }}
            />

            <Stack.Screen
              name="CadastroProduto"
              component={CadastroProdutoScreen}
              options={{ title: 'Produto' }}
            />

            <Stack.Screen
              name="Sobre"
              component={SobreScreen}
              options={{ title: 'Sobre o aplicativo' }}
            />

            <Stack.Screen
              name="DetalhesProduto"
              component={DetalhesProdutoScreen}
              options={{ title: 'Detalhes do produto' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F8F3',
    gap: 10,
  },
});
