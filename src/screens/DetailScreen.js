import React, { useContext } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Alert, SafeAreaView, StatusBar, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BookContext from '../context/BookContext';


// NOTE: using View background color instead of LinearGradient to strict dependency safety unless sure it's installed (it is usually in managed workflow).
// I will stick to standard Views for safety.

const { width } = Dimensions.get('window');

const DetailScreen = ({ route, navigation }) => {
  const { deleteBook, books } = useContext(BookContext);
  const { book } = route.params;

  // Reactivity check
  const currentBook = books.find(b => b.id === book.id);
  if (!currentBook) return null;

  const imageUri = `https://picsum.photos/seed/${currentBook.id}/400/600`;

  const handleDelete = () => {
    Alert.alert(
      "Hapus Buku",
      "Yakin ingin menghapus buku ini?",
      [
        { text: "Batal", style: "cancel" },
        { 
          text: "Hapus", 
          style: 'destructive',
          onPress: () => {
             deleteBook(currentBook.id);
             navigation.goBack();
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Header Image Background */}
      <View style={styles.headerImageContainer}>
        <Image source={{ uri: imageUri }} style={styles.headerImage} blurRadius={3} />
        <View style={styles.overlay} />
        
        {/* Absolute Book Cover */}
        <View style={styles.bookCoverContainer}>
            <Image source={{ uri: imageUri }} style={styles.bookCover} />
        </View>
      </View>

      <ScrollView style={styles.contentScroll} contentContainerStyle={styles.scrollContent}>
        <View style={styles.infoCard}>
            <Text style={styles.title}>{currentBook.title}</Text>
            <Text style={styles.author}>{currentBook.author}</Text>
            <Text style={styles.price}>Rp {currentBook.price ? currentBook.price.toLocaleString('id-ID') : '0'}</Text>

            <View style={styles.divider} />
            
            <Text style={styles.sectionTitle}>Sinopsis</Text>
            <Text style={styles.description}>{currentBook.description}</Text>
            
            <View style={styles.spacer} />
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={[styles.actionButton, styles.editBtn]} onPress={() => navigation.navigate('Form', { book: currentBook })}>
            <Ionicons name="create-outline" size={20} color="#2563EB" />
            <Text style={[styles.btnText, styles.editBtnText]}>Edit</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.actionButton, styles.deleteBtn]} onPress={handleDelete}>
            <Ionicons name="trash-outline" size={20} color="white" />
            <Text style={styles.btnText}>Hapus</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  headerImageContainer: {
    height: 280,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
    position: 'relative',
    backgroundColor: '#2563EB',
  },
  headerImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    opacity: 0.6,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  bookCoverContainer: {
    marginBottom: -40, // Pull partial cover into white area
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
    zIndex: 10,
  },
  bookCover: {
    width: 140,
    height: 200,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'white',
  },
  contentScroll: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 50, // Space for book cover
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  infoCard: {
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 6,
    lineHeight: 30,
  },
  author: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 12,
    fontWeight: '500',
  },
  price: {
    fontSize: 26,
    fontWeight: '900',
    color: '#2563EB',
    marginBottom: 20,
  },
  divider: {
    width: 60,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    marginBottom: 25,
  },
  sectionTitle: {
    alignSelf: 'flex-start',
    fontSize: 18,
    fontWeight: '700',
    color: '#374151',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 26,
    color: '#4B5563',
    textAlign: 'left',
    width: '100%',
  },
  spacer: {
    height: 40,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    // Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 20,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    marginHorizontal: 6,
  },
  editBtn: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#2563EB',
  },
  editBtnText: {
    color: '#2563EB',
  },
  deleteBtn: {
    backgroundColor: '#EF4444',
  },
  btnText: {
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
    color: 'white',
  },
});

export default DetailScreen;
