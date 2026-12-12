
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

import {
  addDoc,
  collection,
  doc,
  getDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';

import { auth, db } from '../services/firebase';

const categorias = [
  'Animais',
  'Hortaliças',
  'Grãos para alimentação animal',
  'Derivados do leite',
];

export default function CadastroProdutoScreen({ navigation, route }) {
  const produto = route.params?.produto;

  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState('');
  const [preco, setPreco] = useState('');
  const [unidade, setUnidade] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagemUrl, setImagemUrl] = useState('');
  const [telefone, setTelefone] = useState('');
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    if (produto) {
      setNome(produto.nome || '');
      setCategoria(produto.categoria || '');
      setPreco(String(produto.preco || ''));
      setUnidade(produto.unidade || '');
      setDescricao(produto.descricao || '');
      setImagemUrl(produto.imagemUrl || '');
      setTelefone(produto.telefone || '');
    }
  }, [produto]);

  async function salvarProduto() {
    if (!nome.trim() || !categoria || !preco.trim()) {
      Alert.alert('Atenção', 'Preencha o nome, a categoria e o preço.');
      return;
    }

    const precoConvertido = Number(
      preco.replace(/\./g, '').replace(',', '.')
    );

    if (!Number.isFinite(precoConvertido) || precoConvertido <= 0) {
      Alert.alert('Atenção', 'Digite um preço válido.');
      return;
    }

    if (
      imagemUrl.trim() &&
      !/^https?:\/\/.+/i.test(imagemUrl.trim())
    ) {
      Alert.alert('Atenção', 'Digite um endereço de imagem válido.');
      return;
    }

    const telefoneLimpo = telefone.replace(/\D/g, '');

    if (
      telefoneLimpo &&
      telefoneLimpo.length !== 10 &&
      telefoneLimpo.length !== 11
    ) {
      Alert.alert(
        'Atenção',
        'Digite um número válido com DDD. Exemplo: 87999999999.'
      );
      return;
    }

    try {
      setCarregando(true);

      const usuario = auth.currentUser;

      if (!usuario) {
        Alert.alert('Erro', 'Você precisa entrar na sua conta.');
        return;
      }

      const perfil = await getDoc(doc(db, 'users', usuario.uid));

      if (!perfil.exists()) {
        Alert.alert('Erro', 'Não encontramos seu perfil. Entre novamente.');
        return;
      }

      const dadosProduto = {
        nome: nome.trim(),
        categoria: categoria,
        preco: precoConvertido,
        unidade: unidade.trim(),
        descricao: descricao.trim(),
        imagemUrl: imagemUrl.trim(),
        telefone: telefoneLimpo,
        sellerId: usuario.uid,
        sellerNome: perfil.data().nome || '',
      };

      if (produto) {
        await updateDoc(doc(db, 'products', produto.id), {
          ...dadosProduto,
          atualizadoEm: serverTimestamp(),
        });

        Alert.alert('Sucesso', 'Produto atualizado!');
      } else {
        await addDoc(collection(db, 'products'), {
          ...dadosProduto,
          criadoEm: serverTimestamp(),
        });

        Alert.alert('Sucesso', 'Produto cadastrado!');
      }

      navigation.goBack();
    } catch (error) {
      Alert.alert(
        'Erro',
        'Não foi possível salvar o produto. Verifique sua conexão e tente novamente.'
      );
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.conteudo}
    >
      <Text style={styles.titulo}>
        {produto ? 'Editar produto' : 'Cadastrar produto'}
      </Text>

      <Text style={styles.label}>Nome do produto</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: Milho"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Categoria</Text>
      <Text style={styles.instrucao}>
        Escolha uma das categorias da pesquisa:
      </Text>

      {categorias.map((item) => (
        <TouchableOpacity
          key={item}
          style={[
            styles.opcaoCategoria,
            categoria === item && styles.opcaoSelecionada,
          ]}
          onPress={() => setCategoria(item)}
          activeOpacity={0.8}
        >
          <View style={styles.circulo}>
            {categoria === item && (
              <View style={styles.circuloSelecionado} />
            )}
          </View>

          <Text
            style={[
              styles.textoCategoria,
              categoria === item && styles.textoCategoriaSelecionada,
            ]}
          >
            {item}
          </Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Preço (R$)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: 25,00"
        value={preco}
        onChangeText={setPreco}
        keyboardType="decimal-pad"
      />

      <Text style={styles.label}>Unidade de venda</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: kg, litro, unidade, saco..."
        value={unidade}
        onChangeText={setUnidade}
      />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={[styles.input, styles.descricao]}
        placeholder="Descreva seu produto..."
        value={descricao}
        onChangeText={setDescricao}
        multiline
        textAlignVertical="top"
      />

      <Text style={styles.label}>Link da imagem (URL)</Text>
      <TextInput
        style={styles.input}
        placeholder="Cole aqui o link direto da foto"
        value={imagemUrl}
        onChangeText={setImagemUrl}
        autoCapitalize="none"
        keyboardType="url"
      />

      <Text style={styles.aviso}>
        O link da imagem é opcional. Use um endereço direto da foto.
      </Text>

      <Text style={styles.label}>WhatsApp do vendedor (opcional)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex.: 87999999999"
        value={telefone}
        onChangeText={setTelefone}
        keyboardType="phone-pad"
        maxLength={15}
      />

      <Text style={styles.aviso}>
        Informe o número com DDD. Ele será exibido aos clientes interessados no produto.
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={salvarProduto}
        disabled={carregando}
      >
        {carregando ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.textoBotao}>
            {produto ? 'Salvar alterações' : 'Cadastrar produto'}
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoVoltar}>Cancelar e voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8F3',
  },
  conteudo: {
    padding: 22,
    paddingBottom: 40,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#245C38',
    textAlign: 'center',
    marginBottom: 25,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#245C38',
    marginBottom: 7,
    marginTop: 12,
  },
  instrucao: {
    color: '#777777',
    fontSize: 13,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5DED3',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
  },
  opcaoCategoria: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5DED3',
    borderRadius: 10,
    padding: 14,
    marginBottom: 9,
  },
  opcaoSelecionada: {
    borderColor: '#245C38',
    backgroundColor: '#EAF2E9',
  },
  circulo: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#8A9B8B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  circuloSelecionado: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#245C38',
  },
  textoCategoria: {
    color: '#444444',
    fontSize: 15,
    flex: 1,
  },
  textoCategoriaSelecionada: {
    color: '#245C38',
    fontWeight: 'bold',
  },
  descricao: {
    height: 110,
  },
  aviso: {
    color: '#777777',
    fontSize: 12,
    marginTop: 7,
  },
  botao: {
    backgroundColor: '#245C38',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
  },
  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoVoltar: {
    padding: 15,
    alignItems: 'center',
    marginTop: 8,
  },
  textoVoltar: {
    color: '#666666',
    fontSize: 15,
  },
});
