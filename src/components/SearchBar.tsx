import React, { useState } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Search } from 'lucide-react-native';

interface SearchBarProps {
  onSearch: (city: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, placeholder }) => {
  const [city, setCity] = useState('');

  const handlePress = () => {
    if (city.trim()) {
      onSearch(city.trim());
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputWrapper}>
        <Search color="#fff" size={20} style={styles.searchIcon} />
        <TextInput
          style={styles.input}
          placeholder={placeholder || "Entrez une ville..."}
          placeholderTextColor="rgba(255, 255, 255, 0.6)"
          value={city}
          onChangeText={setCity}
          onSubmitEditing={handlePress}
        />
      </View>
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <LinearGradient
          colors={['#60a5fa', '#2563eb']}
          style={styles.buttonGradient}
        >
          <Text style={styles.buttonText}>Rechercher</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 60,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  searchIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  button: {
    height: 60,
    borderRadius: 16,
    overflow: 'hidden',
  },
  buttonGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
