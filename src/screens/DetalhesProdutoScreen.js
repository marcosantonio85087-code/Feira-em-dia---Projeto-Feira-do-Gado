
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function DetalhesProdutoScreen({ route }) {
  const { produto } = route.params;

  return (
    <ScrollView style={styles.container}>
      {produto.imagemUrl ? (
        <Image
          source={{ uri: produto.imagemUrl }}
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

      <View style={styles.conteudo}>
        <Text style={styles.categoria}>
          {produto.categoria || 'Sem categoria'}
        </Text>

        <Text style={styles.nome}>
          {produto.nome}
        </Text>

        <Text style={styles.preco}>
          R$ {Number(produto.preco).toFixed(2).replace('.', ',')}
          {produto.unidade ? ` / ${produto.unidade}` : ''}
        </Text>

        <View style={styles.linha} />

        <Text style={styles.tituloSecao}>Descrição</Text>

        <Text style={styles.descricao}>
          {produto.descricao || 'Nenhuma descrição informada.'}
        </Text>

        <View style={styles.cardVendedor}>
          <Text style={styles.tituloSecao}>
            Informações do vendedor
          </Text>

          <Text style={styles.vendedor}>
            {produto.sellerNome || 'Vendedor não informado'}
          </Text>

          {produto.telefone ? (
            <View style={styles.contato}>
              <Text style={styles.tituloContato}>
                Telefone / WhatsApp
              </Text>

              <Text
                style={styles.telefone}
                selectable={true}
              >
                {produto.telefone}
              </Text>

              <Text style={styles.aviso}>
                Você pode selecionar e copiar o número.
              </Text>
            </View>
          ) : (
            <Text style={styles.semContato}>
              O vendedor não informou um telefone.
            </Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8F3',
  },
  imagem: {
    width: '100%',
    height: 280,
    backgroundColor: '#E5EDE4',
  },
  semImagem: {
    height: 220,
    backgroundColor: '#E5EDE4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoSemImagem: {
    color: '#777777',
  },
  conteudo: {
    padding: 20,
  },
  categoria: {
    color: '#63836A',
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  nome: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#245C38',
    marginTop: 8,
  },
  preco: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginTop: 15,
  },
  linha: {
    height: 1,
    backgroundColor: '#DDDDDD',
    marginVertical: 22,
  },
  tituloSecao: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#245C38',
    marginBottom: 10,
  },
  descricao: {
    fontSize: 16,
    color: '#555555',
    lineHeight: 24,
  },
  cardVendedor: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginTop: 25,
    marginBottom: 25,
    elevation: 2,
  },
  vendedor: {
    fontSize: 16,
    color: '#555555',
  },
  contato: {
    marginTop: 18,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  tituloContato: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#245C38',
    marginBottom: 7,
  },
  telefone: {
    fontSize: 18,
    color: '#2E7D32',
    fontWeight: 'bold',
  },
  aviso: {
    color: '#888888',
    fontSize: 12,
    marginTop: 6,
  },
  semContato: {
    color: '#888888',
    fontSize: 14,
    marginTop: 12,
  },
});
