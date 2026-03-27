import React, { useState } from 'react';
import {View, Text, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';

export default function Index() {
  const tips = [
    'Olá, prof',
    'Beba um copo de água ao acordar.',
    'Anote suas 3 prioridades do dia.',
    'Faça uma pausa para alongar o corpo.',
    'Evite compras por impulso por 24 horas.',
    'Durma alguns minutos mais cedo hoje.',
    'Evite usar o celular durante as refeições.',
    'Reserve 10 minutos para respirar e desacelerar.'
  ];

  const getRandomTip = () => {
    return tips[Math.floor(Math.random() * tips.length)];
  };

  const [currentTip, setCurrentTip] = useState(getRandomTip());

  const generateNewTip = () => {
    let newTip = getRandomTip();

    while (newTip === currentTip && tips.length > 1) {
      newTip = getRandomTip();
    }

    setCurrentTip(newTip);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#EAF3FF" />

      <Text style={styles.title}>Gerador de Dicas</Text>

      <View style={styles.iconContainer}>
        <Text style={styles.icon}>💡</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.tipText}>{currentTip}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={generateNewTip}>
        <Text style={styles.buttonText}>Nova dica</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EAF3FF',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 30,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#1F2D3D',
    marginBottom: 28,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFF4CC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  icon: {
    fontSize: 28,
  },
  card: {
    width: 300,
    height: 300,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  tipText: {
    fontSize: 22,
    lineHeight: 30,
    textAlign: 'center',
    color: '#1F2D3D',
    fontWeight: '600',
  },
  button: {
    width: 300,
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});