
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  Image,
  TextInput,
  ScrollView,
} from 'react-native';

import { collection, getDocs } from 'firebase/firestore';
import { db } from '../services/firebase';

const categorias = [
  'Todas',
  'Animais',
  'Hortaliças',
  'Grãos para alimentação animal',
  'Derivados do leite',
];

export default function CatalogoScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [pesquisa, setPesquisa] = useState('');
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('Todas');

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function carregarProdutos() {
    try {
      const consulta = await getDocs(collection(db, 'products'));

      const lista = consulta.docs.map((documento) => ({
        id: documento.id,
        ...documento.data(),
      }));

      setProdutos(lista);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os produtos.');
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }

  function atualizarLista() {
    setAtualizando(true);
    carregarProdutos();
  }

  const produtosFiltrados = produtos.filter((produto) => {
    const nomeProduto = (produto.nome || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

    const textoPesquisa = pesquisa
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

    const correspondeNome = nomeProduto.includes(textoPesquisa);

    const correspondeCategoria =
      categoriaSelecionada === 'Todas' ||
      produto.categoria === categoriaSelecionada;

    return correspondeNome && correspondeCategoria;
  });

  function renderizarProduto({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() =>
          navigation.navigate('DetalhesProduto', {
            produto: item,
          })
        }
      >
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

          <View style={styles.linha} />

          <Text style={styles.vendedor}>
            Vendedor: {item.sellerNome || 'Não informado'}
          </Text>

          <Text style={styles.verDetalhes}>
            Toque para ver detalhes
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  if (carregando) {
    return (
      <View style={styles.carregando}>
        <ActivityIndicator size="large" color="#245C38" />
        <Text>Carregando produtos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Produtos disponíveis</Text>

      <Text style={styles.subtitulo}>
        Encontre produtos anunciados pelos vendedores.
      </Text>

      <TextInput
        style={styles.pesquisa}
        placeholder="Pesquisar produto..."
        value={pesquisa}
        onChangeText={setPesquisa}
      />

      <Text style={styles.tituloFiltro}>Categorias</Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.listaCategorias}
      >
        {categorias.map((categoria) => (
          <TouchableOpacity
            key={categoria}
            style={[
              styles.botaoCategoria,
              categoriaSelecionada === categoria &&
                styles.categoriaAtiva,
            ]}
            onPress={() => setCategoriaSelecionada(categoria)}
          >
            <Text
              style={[
                styles.textoCategoria,
                categoriaSelecionada === categoria &&
                  styles.textoCategoriaAtiva,
              ]}
            >
              {categoria}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.contagem}>
        {produtosFiltrados.length} produto(s) encontrado(s)
      </Text>

      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={renderizarProduto}
        contentContainerStyle={styles.lista}
        keyboardShouldPersistTaps="handled"
        refreshing={atualizando}
        onRefresh={atualizarLista}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            {produtos.length === 0
              ? 'Ainda não existem produtos cadastrados.'
              : 'Nenhum produto encontrado.'}
          </Text>
        }
      />

      <TouchableOpacity
        style={styles.voltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoVoltar}>Voltar</Text>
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
    fontSize: 25,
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
  pesquisa: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5DFD2',
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    marginBottom: 15,
  },
  tituloFiltro: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#245C38',
    marginBottom: 10,
  },
  listaCategorias: {
    maxHeight: 45,
    marginBottom: 12,
  },
  botaoCategoria: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5DFD2',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 9,
    marginRight: 8,
  },
  categoriaAtiva: {
    backgroundColor: '#245C38',
    borderColor: '#245C38',
  },
  textoCategoria: {
    color: '#245C38',
    fontWeight: 'bold',
  },
  textoCategoriaAtiva: {
    color: '#FFFFFF',
  },
  contagem: {
    color: '#777777',
    fontSize: 13,
    marginBottom: 12,
  },
  lista: {
    paddingBottom: 20,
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
    height: 190,
    backgroundColor: '#E5EDE4',
  },
  semImagem: {
    width: '100%',
    height: 150,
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 10,
  },
  descricao: {
    color: '#555555',
    marginTop: 10,
    lineHeight: 21,
  },
  linha: {
    height: 1,
    backgroundColor: '#E5E5E5',
    marginTop: 15,
  },
  vendedor: {
    color: '#777777',
    marginTop: 12,
    fontSize: 13,
  },
  verDetalhes: {
    color: '#245C38',
    fontWeight: 'bold',
    fontSize: 13,
    marginTop: 12,
  },
  vazio: {
    textAlign: 'center',
    color: '#666666',
    marginTop: 40,
    fontSize: 16,
  },
  voltar: {
    backgroundColor: '#245C38',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  textoVoltar: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
