import React from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';
import { useAppSelector, useAppDispatch } from '../redux/hooks';
import { toggleVisited } from '../redux/placesSlice';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../App';
import colors from '../styles/colors';

type PlaceDetailsRouteProp = RouteProp<RootStackParamList, 'PlaceDetails'>;

const PlaceDetailsScreen = () => {
  const route = useRoute<PlaceDetailsRouteProp>();
  const { placeId } = route.params;
  const dispatch = useAppDispatch();

  const place = useAppSelector(state =>
    state.places.items.find(p => p.id === placeId),
  );

  if (!place) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Place not found</Text>
      </View>
    );
  }

  const handleToggleVisited = () => {
    dispatch(toggleVisited(place.id));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: place.image }}
        style={styles.image}
        resizeMode="cover"
      />
      <Text style={styles.title}>{place.name}</Text>
      {place.location ? (
        <Text style={styles.location}>Location: {place.location}</Text>
      ) : null}
      <Text style={styles.description}>{place.description}</Text>
      <Text
        style={[
          styles.status,
          place.visited ? styles.visited : styles.notVisited,
        ]}
      >
        Status: {place.visited ? 'Visited ✅' : 'Not Visited ❌'}
      </Text>
      <Button
        title={place.visited ? 'Mark as Unvisited' : 'Mark as Visited'}
        onPress={handleToggleVisited}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 16,
    backgroundColor: colors.background,
    alignItems: 'center',
  },
  image: { width: '100%', height: 220, borderRadius: 10, marginBottom: 16 },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  location: { fontSize: 16, color: colors.text, marginBottom: 8 },
  description: { fontSize: 16, marginBottom: 16, textAlign: 'justify' },
  status: { fontSize: 18, marginBottom: 20 },
  visited: { color: colors.visited },
  notVisited: { color: colors.notVisited },
  error: { fontSize: 18, color: colors.notVisited },
});

export default PlaceDetailsScreen;
