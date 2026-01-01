import React, { useState, useContext } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import BookContext from '../context/BookContext';
import { Ionicons } from '@expo/vector-icons';

const FormScreen = ({ navigation, route }) => {
  const { addBook, editBook } = useContext(BookContext);
  
  const book = route.params?.book;
  
  const [title, setTitle] = useState(book ? book.title : '');
  const [author, setAuthor] = useState(book ? book.author : '');
  const [description, setDescription] = useState(book ? book.description : '');
  const [price, setPrice] = useState(book ? book.price.toString() : '');

  const isEditing = !!book;

  const handleSubmit = () => {
    if (isEditing) {
      editBook(book.id, title, author, description, price, () => {
        navigation.goBack();
        navigation.pop();
        navigation.navigate('Home');
      });
    } else {
      addBook(title, author, description, price, () => {
        navigation.goBack();
      });
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.headerContainer}>
           <Text style={styles.headerTitle}>
             {isEditing ? 'Edit Data Buku' : 'Tambah Buku Baru'}
           </Text>
           <Text style={styles.headerSubtitle}>
             Lengkapi informasi buku di bawah ini
           </Text>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Judul Buku</Text>
          <View style={styles.inputContainer}>
             <Ionicons name="book-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
             <TextInput 
               style={styles.input} 
               value={title} 
               onChangeText={setTitle}
               placeholder="Contoh: Laskar Pelangi"
               placeholderTextColor="#9CA3AF"
             />
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Penulis</Text>
          <View style={styles.inputContainer}>
             <Ionicons name="person-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
             <TextInput 
               style={styles.input} 
               value={author} 
               onChangeText={setAuthor}
               placeholder="Nama Penulis" 
               placeholderTextColor="#9CA3AF"
             />
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Harga (Rp)</Text>
          <View style={styles.inputContainer}>
             <Ionicons name="pricetag-outline" size={20} color="#9CA3AF" style={styles.inputIcon} />
             <TextInput 
               style={styles.input} 
               value={price} 
               onChangeText={setPrice}
               placeholder="0" 
               keyboardType="numeric"
               placeholderTextColor="#9CA3AF"
             />
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Sinopsis / Deskripsi</Text>
          <TextInput 
            style={[styles.input, styles.textArea]} 
            value={description} 
            onChangeText={setDescription}
            placeholder="Tulis deskripsi singkat tentang buku ini..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={5}
            textAlignVertical="top" 
          />
        </View>

        <TouchableOpacity 
           style={styles.submitButton} 
           onPress={handleSubmit}
           activeOpacity={0.8}
        >
          <Text style={styles.submitButtonText}>
            {isEditing ? 'Simpan Perubahan' : 'Simpan Buku'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 24,
  },
  headerContainer: {
    marginBottom: 32,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#111827',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    height: 50,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  textArea: {
    height: 120,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    backgroundColor: '#F9FAFB',
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#2563EB',
    height: 54,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    // Shadow
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default FormScreen;
