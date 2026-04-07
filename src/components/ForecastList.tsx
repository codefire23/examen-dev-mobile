import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { ForecastData } from '../services/weatherApi';

interface ForecastListProps {
  forecast: ForecastData[];
}

export const ForecastList: React.FC<ForecastListProps> = ({ forecast }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Prévisions (5 jours)</Text>
      <View style={styles.list}>
        {forecast.map((item, index) => (
          <View key={index} style={styles.item}>
            <Text style={styles.day}>{item.date}</Text>
            <View style={styles.info}>
              <Text style={styles.temp}>{item.temp}°</Text>
              <Text style={styles.desc}>{item.description}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  list: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 24,
    padding: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  day: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textTransform: 'capitalize',
    width: 100,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-end',
    gap: 12,
  },
  temp: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    width: 40,
    textAlign: 'right',
  },
  desc: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    textAlign: 'right',
    flex: 1,
    textTransform: 'capitalize',
  },
});
