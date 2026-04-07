import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { 
  ChevronLeft,
  Sun,
  Cloud,
  CloudRain,
  CloudLightning,
  CloudSnow
} from 'lucide-react-native';
import { getWeather, ForecastData } from '../../../src/services/weatherApi';
import { WeatherHeader } from '../../../src/components/WeatherHeader';
import { ForecastList } from '../../../src/components/ForecastList';

const getThemeColors = (condition: string) => {
  const cond = condition.toLowerCase();
  if (cond.includes('clear') || cond.includes('sun')) return ['#F59E0B', '#EF4444'] as [string, string, ...string[]];
  if (cond.includes('cloud')) return ['#64748B', '#334155'] as [string, string, ...string[]];
  if (cond.includes('rain')) return ['#3B82F6', '#1D4ED8'] as [string, string, ...string[]];
  return ['#1e3a8a', '#3b82f6'] as [string, string, ...string[]];
};

export default function ForecastScreen() {
  const { city } = useLocalSearchParams<{ city: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [forecast, setForecast] = useState<ForecastData[]>([]);
  const [condition, setCondition] = useState('clear');

  useEffect(() => {
    fetchForecast();
  }, [city]);

  const fetchForecast = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getWeather(city);
      setForecast(result.forecast);
      setCondition(result.current.condition);
    } catch (err) {
      setError("Impossible de récupérer les prévisions.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <LinearGradient colors={['#1e3a8a', '#3b82f6']} style={styles.center}>
        <ActivityIndicator size="large" color="#fff" />
      </LinearGradient>
    );
  }

  const colors = getThemeColors(condition);

  return (
    <LinearGradient colors={colors} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <WeatherHeader title={`Prévisions - ${city}`} onBack={() => router.back()} />
        
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.infoBox}>
            <Text style={styles.infoText}>Voici les prévisions météo pour les 5 prochains jours à {city}.</Text>
          </View>
          
          <ForecastList forecast={forecast} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  infoBox: {
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginHorizontal: 20,
    borderRadius: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  infoText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    opacity: 0.9,
  }
});
