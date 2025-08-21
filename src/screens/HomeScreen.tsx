import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { fetchPlaces, toggleVisited } from '../redux/placesSlice';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

type Props = {
  navigation: HomeScreenNavigationProp;
};

const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [search, setSearch] = useState('');
  const dispatch = useAppDispatch();
  const places = useAppSelector(state => state.places.items);
  const loading = useAppSelector(state => state.places.loading);

  useEffect(() => {
    dispatch(fetchPlaces());
  }, [dispatch]);

  const filteredPlaces = places.filter(place =>
    place.name.toLowerCase().includes(search.toLowerCase()),
  );

  const getRandomPlace = () => {
    if (places.length === 0) return;
    const randomIndex = Math.floor(Math.random() * places.length);
    navigation.navigate('PlaceDetails', { placeId: places[randomIndex].id });
  };

  const handleToggleVisited = (id: string) => {
    dispatch(toggleVisited(id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Historical Places</Text>

      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Search places..."
        style={styles.searchInput}
      />

      {loading ? (
        <Text>Loading places...</Text>
      ) : (
        <FlatList
          data={filteredPlaces}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('PlaceDetails', { placeId: item.id })
              }
              style={styles.placeCard}
            >
              <Image
                source={{ uri: item.image }}
                style={styles.placeImage}
                resizeMode="cover"
              />
              <View style={styles.placeInfo}>
                <Text style={styles.placeName}>{item.name}</Text>
                {item.location ? (
                  <Text style={styles.placeLocation}>{item.location}</Text>
                ) : null}
                <Text
                  style={[
                    styles.status,
                    item.visited ? styles.visited : styles.notVisited,
                  ]}
                  onPress={() => handleToggleVisited(item.id)}
                >
                  {item.visited ? 'Visited ✅' : 'Not Visited 📍'}
                </Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      <TouchableOpacity onPress={getRandomPlace} style={styles.randomButton}>
        <Text style={styles.randomButtonText}>Suggest Random Place</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    marginBottom: 16,
  },
  placeCard: {
    marginBottom: 16,
    borderRadius: 10,
    backgroundColor: '#f9f9f9',
    overflow: 'hidden',
    elevation: 2,
  },
  placeImage: { width: '100%', height: 180 },
  placeInfo: { padding: 12 },
  placeName: { fontSize: 18, fontWeight: '600' },
  placeLocation: { fontSize: 14, color: '#666', marginTop: 2 },
  status: { fontSize: 14, marginTop: 6 },
  visited: { color: 'green' },
  notVisited: { color: 'red' },
  randomButton: {
    marginTop: 20,
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#007BFF',
  },
  randomButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
});

export default HomeScreen;
