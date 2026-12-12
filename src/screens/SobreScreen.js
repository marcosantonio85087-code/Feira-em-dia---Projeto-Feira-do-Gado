
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function SobreScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.conteudo}>
        <Text style={styles.nome}>Feira em Dia</Text>

        <Text style={styles.subtitulo}>
          Conectando produtores e consumidores.
        </Text>

        <View style={styles.card}>
          <Text style={styles.titulo}>Sobre o aplicativo</Text>

          <Text style={styles.texto}>
            O Feira em Dia é um aplicativo desenvolvido com o objetivo
            de facilitar a divulgação e a comercialização de produtos
            relacionados ao setor agropecuário.
          </Text>

          <Text style={styles.texto}>
            A plataforma permite que vendedores anunciem seus produtos,
            adicionando informações, preços, descrições e imagens.
          </Text>

          <Text style={styles.texto}>
            Os clientes podem consultar os anúncios e conhecer os
            produtos disponíveis, facilitando o contato entre
            vendedores e consumidores.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.titulo}>Objetivo</Text>

          <Text style={styles.texto}>
            Tornar a divulgação de produtos mais acessível e organizada,
            aproximando quem vende de quem deseja comprar.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.titulo}>Projeto</Text>

          <Text style={styles.texto}>
            Aplicativo desenvolvido como parte do Projeto Integrador
            do Instituto Federal do Sertão Pernambucano (IFSertãoPE).
          </Text>
        </View>

        <Text style={styles.rodape}>
          Feira em Dia © 2026
        </Text>
      </View>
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
  },
  nome: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#245C38',
    textAlign: 'center',
    marginTop: 20,
  },
  subtitulo: {
    fontSize: 15,
    color: '#63836A',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 13,
    marginBottom: 17,
    elevation: 2,
  },
  titulo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#245C38',
    marginBottom: 12,
  },
  texto: {
    fontSize: 15,
    color: '#555555',
    lineHeight: 23,
    marginBottom: 10,
    textAlign: 'justify',
  },
  rodape: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 15,
    marginBottom: 25,
  },
});
