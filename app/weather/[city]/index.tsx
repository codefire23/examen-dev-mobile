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
  Sun, 
  Cloud, 
  CloudRain, 
  CloudLightning, 
  CloudSnow,
  ChevronLeft,
  ChevronRight
} from 'lucide-react-native';
import { getWeather, WeatherData } from '../../../src/services/weatherApi';
import { WeatherHeader } from '../../../src/components/WeatherHeader';
import { CurrentWeather } from '../../../src/components/CurrentWeather';

const getWeatherTheme = (condition: string) => {
  const cond = condition.toLowerCase();
  if (cond.includes('clear') || cond.includes('sun')) {
    return {
      colors: ['#F59E0B', '#EF4444'] as [string, string, ...string[]],
      icon: Sun,
    };
  }
  if (cond.includes('cloud')) {
    return {
      colors: ['#64748B', '#334155'] as [string, string, ...string[]],
      icon: Cloud,
    };
  }
  if (cond.includes('rain') || cond.includes('drizzle')) {
    return {
      colors: ['#3B82F6', '#1D4ED8'] as [string, string, ...string[]],
      icon: CloudRain,
    };
  }
  if (cond.includes('thunder')) {
    return {
      colors: ['#4338CA', '#1E1B4B'] as [string, string, ...string[]],
      icon: CloudLightning,
    };
  }
  if (cond.includes('snow')) {
    return {
      colors: ['#93C5FD', '#1E40AF'] as [string, string, ...string[]],
      icon: CloudSnow,
    };
  }
  return {
    colors: ['#3B82F6', '#1E3A8A'] as [string, string, ...string[]],
    icon: Cloud,
  };
};

export default function CurrentWeatherScreen() {
  const { city } = useLocalSearchParams<{ city: string }>();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<WeatherData | null>(null);

  useEffect(() => {
    fetchWeather();
  }, [city]);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getWeather(city);
      setData(result.current);
    } catch (err) {
      setError("Impossible de récupérer la météo. Vérifiez le nom de la ville.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <LinearGradient colors={['#1e3a8a', '#3b82f6']} style={styles.center}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loadingText}>Récupération des données...</Text>
      </LinearGradient>
    );
  }

  if (error || !data) {
    return (
      <LinearGradient colors={['#EF4444', '#991B1B']} style={styles.center}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.replace('/')}>
          <ChevronLeft color="#fff" size={28} />
        </TouchableOpacity>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchWeather}>
          <Text style={styles.retryText}>Réessayer</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  const theme = getWeatherTheme(data.condition);

  return (
    <LinearGradient colors={theme.colors} style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <WeatherHeader title={data.city} onBack={() => router.replace('/')} />

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <CurrentWeather data={data} Icon={theme.icon} />
          
          <View style={styles.footer}>
            <TouchableOpacity 
              style={styles.forecastButton} 
              onPress={() => router.push(`/weather/${city}/forecast`)}
            >
              <Text style={styles.forecastText}>Voir les prévisions sur 5 jours</Text>
              <ChevronRight color="#fff" size={20} />
            </TouchableOpacity>
          </View>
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
    padding: 20,
  },
  loadingText: {
    color: '#fff',
    marginTop: 16,
    fontSize: 16,
    fontWeight: '500',
  },
  errorText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 24,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 12,
  },
  retryText: {
    color: '#fff',
    fontWeight: '600',
  },
  scrollContent: {
    paddingBottom: 40,
    flex: 1,
    justifyContent: 'space-between',
  },
  footer: {
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 20,
  },
  forecastButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    gap: 8,
  },
  forecastText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
  }
});
