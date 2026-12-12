
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

import { signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../services/firebase';

export default function HomeScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function carregarPerfil() {
      try {
        const usuario = auth.currentUser;

        if (usuario) {
          const documento = await getDoc(doc(db, 'users', usuario.uid));

          if (documento.exists()) {
            setNome(documento.data().nome || '');
          }
        }
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível carregar seu perfil.');
      } finally {
        setCarregando(false);
      }
    }

    carregarPerfil();
  }, []);

  async function sair() {
    try {
      await signOut(auth);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível sair da conta.');
    }
  }

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#245C38" />
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Feira em Dia</Text>

      <Text style={styles.boasVindas}>Olá, {nome}!</Text>

      <Text style={styles.descricao}>
        Encontre produtos do meio rural ou anuncie seus próprios produtos.
      </Text>

      <View style={styles.secao}>
        <Text style={styles.tituloSecao}>Área do Cliente</Text>

        <Text style={styles.textoSecao}>
          Consulte produtos, preços e informações dos vendedores.
        </Text>

        <TouchableOpacity
          style={styles.botao}
          onPress={() => navigation.navigate('Catalogo')}
        >
          <Text style={styles.textoBotao}>Ver produtos</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.secao}>
        <Text style={styles.tituloSecao}>Área do Vendedor</Text>

        <Text style={styles.textoSecao}>
          Cadastre e gerencie seus próprios anúncios.
        </Text>

        <TouchableOpacity
          style={styles.botaoSecundario}
          onPress={() => navigation.navigate('MeusProdutos')}
        >
          <Text style={styles.textoBotao}>Gerenciar meus produtos</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.botaoSobre}
        onPress={() => navigation.navigate('Sobre')}
      >
        <Text style={styles.textoSobre}>Sobre o aplicativo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoSair}
        onPress={sair}
      >
        <Text style={styles.textoSair}>Sair da conta</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F5F8F3',
    justifyContent: 'center',
    padding: 22,
  },
  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#245C38',
    textAlign: 'center',
    marginBottom: 25,
  },
  boasVindas: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#245C38',
    textAlign: 'center',
  },
  descricao: {
    fontSize: 15,
    color: '#555555',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 28,
  },
  secao: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
    marginBottom: 18,
    elevation: 2,
  },
  tituloSecao: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#245C38',
  },
  textoSecao: {
    color: '#666666',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 15,
  },
  botao: {
    backgroundColor: '#245C38',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  botaoSecundario: {
    backgroundColor: '#4C805A',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  botaoSobre: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#245C38',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 8,
  },
  textoSobre: {
    color: '#245C38',
    fontSize: 15,
    fontWeight: 'bold',
  },
  botaoSair: {
    padding: 15,
    alignItems: 'center',
    marginTop: 5,
  },
  textoSair: {
    color: '#B3261E',
    fontWeight: 'bold',
  },
});
