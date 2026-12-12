
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';

import {
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
} from 'firebase/firestore';

import { auth, db } from '../services/firebase';

export default function MeusProdutosScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', carregarProdutos);
    return unsubscribe;
  }, [navigation]);

  async function carregarProdutos() {
    try {
      setCarregando(true);

      const consulta = query(
        collection(db, 'products'),
        where('sellerId', '==', auth.currentUser.uid)
      );

      const resultado = await getDocs(consulta);

      const lista = resultado.docs.map((documento) => ({
        id: documento.id,
        ...documento.data(),
      }));

      setProdutos(lista);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar seus produtos.');
    } finally {
      setCarregando(false);
    }
  }

  function excluirProduto(id) {
    Alert.alert(
      'Excluir produto',
      'Tem certeza que deseja excluir este produto?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteDoc(doc(db, 'products', id));
              Alert.alert('Sucesso', 'Produto excluído.');
              carregarProdutos();
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir o produto.');
            }
          },
        },
      ]
    );
  }

  function renderizarProduto({ item }) {
    return (
      <View style={styles.card}>
        {item.imagemUrl ? (
          <Image
            source={{ uri: item.imagemUrl }}
            style={styles.imagem}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.semImagem}>
            <Text style={styles.textoSemImagem}>
              Imagem não disponível
            </Text>
          </View>
        )}

        <View style={styles.informacoes}>
          <Text style={styles.categoria}>{item.categoria}</Text>

          <Text style={styles.nome}>{item.nome}</Text>

          <Text style={styles.preco}>
            R$ {Number(item.preco).toFixed(2).replace('.', ',')}
            {item.unidade ? ` / ${item.unidade}` : ''}
          </Text>

          <Text style={styles.descricao}>
            {item.descricao || 'Sem descrição.'}
          </Text>

          <View style={styles.acoes}>
            <TouchableOpacity
              style={styles.botaoEditar}
              onPress={() =>
                navigation.navigate('CadastroProduto', { produto: item })
              }
            >
              <Text style={styles.textoBotao}>Editar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.botaoExcluir}
              onPress={() => excluirProduto(item.id)}
            >
              <Text style={styles.textoBotao}>Excluir</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#245C38" />
        <Text>Carregando seus produtos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meus Produtos</Text>

      <Text style={styles.subtitulo}>
        Gerencie os produtos que você anunciou.
      </Text>

      <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={() => navigation.navigate('CadastroProduto')}
      >
        <Text style={styles.textoBotao}>+ Cadastrar produto</Text>
      </TouchableOpacity>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={renderizarProduto}
        contentContainerStyle={styles.lista}
        refreshing={carregando}
        onRefresh={carregarProdutos}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Você ainda não cadastrou produtos.
          </Text>
        }
      />

      <TouchableOpacity
        style={styles.voltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoBotao}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8F3',
    padding: 20,
  },
  carregando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#245C38',
    textAlign: 'center',
    marginTop: 15,
  },
  subtitulo: {
    color: '#777777',
    textAlign: 'center',
    marginTop: 7,
    marginBottom: 18,
  },
  botaoAdicionar: {
    backgroundColor: '#245C38',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 18,
    overflow: 'hidden',
    elevation: 3,
  },
  imagem: {
    width: '100%',
    height: 175,
    backgroundColor: '#E5EDE4',
  },
  semImagem: {
    width: '100%',
    height: 130,
    backgroundColor: '#E5EDE4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoSemImagem: {
    color: '#777777',
  },
  informacoes: {
    padding: 17,
  },
  categoria: {
    color: '#63836A',
    fontSize: 13,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  nome: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#245C38',
    marginTop: 5,
  },
  preco: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 10,
  },
  descricao: {
    color: '#555555',
    marginTop: 9,
    lineHeight: 20,
  },
  acoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  botaoEditar: {
    flex: 1,
    backgroundColor: '#4C805A',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoExcluir: {
    flex: 1,
    backgroundColor: '#B3261E',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  lista: {
    paddingBottom: 20,
  },
  vazio: {
    textAlign: 'center',
    color: '#666666',
    marginTop: 35,
    fontSize: 15,
  },
  voltar: {
    backgroundColor: '#245C38',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
});
