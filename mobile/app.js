import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

const AboutMe = () => {
  return (
    <View style={styles.container}>
      <Image 
        source={require('./assets/imgs/black-cat.jpg')} 
        style={styles.image} 
      />
      <View style={styles.content}>
        <Text style={styles.title}>Sobre mim</Text>
        <Text style={styles.description}>
          Olá, meu nome é Mirela Santos...
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center' },
  title: { fontSize: 32, fontFamily: 'Rock Salt' },
  description: { textAlign: 'justify', fontSize: 18 }
});

export default AboutMe;










