import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Button,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function App() {
  // États : données, chargement, erreur, recherche, utilisateur sélectionné
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  // Requête GET avec Axios (async/await)
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (err) {
      setError('Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  // Chargement initial, une seule fois au montage
  useEffect(() => {
    fetchUsers();
  }, []);

  // Recherche locale, insensible à la casse
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchText.toLowerCase())
  );

  // Écran de détails
  if (selectedUser) {
    return (
      <View style={styles.container}>
        <Text style={styles.name}>{selectedUser.name}</Text>
        <Text style={styles.email}>{selectedUser.email}</Text>
        <Text style={styles.detail}>Ville : {selectedUser.address?.city}</Text>
        <Button title="Retour" onPress={() => setSelectedUser(null)} />
      </View>
    );
  }

  // Écran liste
  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Rechercher un utilisateur..."
        value={searchText}
        onChangeText={setSearchText}
        style={styles.input}
      />
      <Button title="Actualiser" onPress={fetchUsers} />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#0000ff" />
          <Text>Chargement des utilisateurs...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
          <Button title="Réessayer" onPress={fetchUsers} />
        </View>
      ) : (
        <FlatList
          data={filteredUsers}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() => setSelectedUser(item)}
            >
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.email}>{item.email}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    paddingTop: 50,
    backgroundColor: '#f5f5f5',
  },
  center: { marginTop: 30, alignItems: 'center' },
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 5,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
    backgroundColor: 'white',
  },
  name: { fontSize: 18, fontWeight: 'bold' },
  email: { fontSize: 14, color: '#666' },
  detail: { fontSize: 16, marginVertical: 10 },
  error: { color: 'red', fontSize: 16, marginBottom: 10 },
});