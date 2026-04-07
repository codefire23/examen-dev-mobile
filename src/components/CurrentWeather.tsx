import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Droplets, Wind } from 'lucide-react-native';
import { WeatherData } from '../services/weatherApi';

interface CurrentWeatherProps {
  data: WeatherData;
  Icon: any;
}

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ data, Icon }) => {
  return (
    <View style={styles.container}>
      <Icon color="#fff" size={100} strokeWidth={1.5} />
      <Text style={styles.temperature}>{data.temp}°</Text>
      <Text style={styles.description}>{data.description}</Text>
      
      <View style={styles.detailsContainer}>
        <View style={styles.detailCard}>
          <Droplets color="rgba(255,255,255,0.7)" size={20} />
          <Text style={styles.detailValue}>{data.humidity}%</Text>
          <Text style={styles.detailLabel}>Humidité</Text>
        </View>
        <View style={styles.detailCard}>
          <Wind color="rgba(255,255,255,0.7)" size={20} />
          <Text style={styles.detailValue}>{data.windSpeed} km/h</Text>
          <Text style={styles.detailLabel}>Vent</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  temperature: {
    fontSize: 96,
    fontWeight: '200',
    color: '#fff',
    marginVertical: 10,
    marginLeft: 15,
  },
  description: {
    fontSize: 24,
    color: 'rgba(255,255,255,0.9)',
    textTransform: 'capitalize',
    fontWeight: '400',
    marginBottom: 30,
  },
  detailsContainer: {
    flexDirection: 'row',
    gap: 20,
    width: '100%',
    paddingHorizontal: 20,
  },
  detailCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 24,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  detailValue: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  detailLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    marginTop: 2,
    textTransform: 'uppercase',
  },
});
