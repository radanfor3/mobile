import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  TextInput,
  ScrollView,
  RefreshControl
} from 'react-native';
import { productsAPI } from '../../services/api';
import { getProductImageColor } from '../../utils/imageUtils';
import { useCart } from '../../context/CartContext';

const CatalogScreen = ({ navigation }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load products
      const productsResponse = await productsAPI.getAllProducts();
      console.log('Products loaded:', productsResponse.data?.length || 0);
      setProducts(productsResponse.data || []);
      
      // Load categories
      const categoriesResponse = await productsAPI.getAllCategories();
      console.log('Categories loaded:', categoriesResponse.data?.length || 0);
      setCategories(categoriesResponse.data || []);
      
    } catch (error) {
      console.error('❌ Error loading data:', error.message);
      Alert.alert('Error', 'Failed to load products and categories. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const loadProductsByCategory = async (categoryId) => {
    try {
      setLoading(true);
      setSelectedCategory(categoryId);

      let response;
      if (categoryId === null) {
        response = await productsAPI.getAllProducts();
      } else {
        response = await productsAPI.getProductsByCategory(categoryId);
      }
      
      console.log('Products by category:', response.data?.length || 0);
      setProducts(response.data || []);
    } catch (error) {
      console.error('❌ Error loading products by category:', error.message);
      Alert.alert('Error', 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadProductsByCategory(selectedCategory);
      return;
    }

    try {
      setLoading(true);
      const response = await productsAPI.searchProducts(searchQuery);
      console.log('Search results:', response.data?.length || 0);
      setProducts(response.data || []);
    } catch (error) {
      console.error('❌ Error searching products:', error.message);
      Alert.alert('Error', 'Failed to search products');
    } finally {
      setLoading(false);
    }
  };

  // Helper function for emojis based on category
  const getProductEmoji = (product) => {
    const category = product.category_name?.toLowerCase() || '';
    
    if (category.includes('betta') || category.includes('fish')) {
      return '🐠';
    } else if (category.includes('food')) {
      return '🍽️';
    } else if (category.includes('tank')) {
      return '🏠';
    } else if (category.includes('supplement')) {
      return '💊';
    } else if (category.includes('filter') || category.includes('pump')) {
      return '⚙️';
    } else if (category.includes('tool')) {
      return '🔧';
    } else if (category.includes('decoration')) {
      return '🎨';
    } else if (category.includes('conditioner')) {
      return '💧';
    } else {
      return '📦';
    }
  };

  const renderProductItem = ({ item }) => {
    const backgroundColor = getProductImageColor(item);
    const emoji = getProductEmoji(item);
    
    return (
      <TouchableOpacity
        style={styles.productCard}
        onPress={() => navigation.navigate('ProductDetail', { product: item })}
      >
        {/* Color block instead of image */}
        <View style={[styles.productColorBlock, { backgroundColor }]}>
          <Text style={styles.productEmoji}>
            {emoji}
          </Text>
        </View>
        
        <View style={styles.productInfo}>
          <Text style={styles.productName}>{item.name}</Text>
          <Text style={styles.productPrice}>₱{parseFloat(item.price).toFixed(2)}</Text>
          <Text style={styles.productCategory}>{item.category_name || 'Uncategorized'}</Text>
          
          <View style={styles.availabilityContainer}>
            <View style={[
              styles.availabilityDot,
              item.availability === 'Available' ? styles.available : styles.soldOut
            ]} />
            <Text style={[
              styles.availabilityText,
              item.availability === 'Available' ? styles.availableText : styles.soldOutText
            ]}>
              {item.availability || 'Available'}
            </Text>
          </View>

          

          {item.description && (
            <Text style={styles.productDescription} numberOfLines={2}>
              {item.description}
            </Text>
          )}

          <Text style={styles.stockText}>
            Stock: {item.stock_quantity || 0}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.addToCartButton,
            (item.availability !== 'Available' && item.availability !== undefined) && styles.disabledButton
          ]}
          onPress={() => handleAddToCart(item)}
          disabled={item.availability !== 'Available' && item.availability !== undefined}
        >
          <Text style={styles.addToCartText}>
            {item.availability === 'Available' || item.availability === undefined ? 'Add to Cart' : 'Out of Stock'}
          </Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  const handleAddToCart = (product) => {
    Alert.alert(
      'Add to Cart',
      `Add ${product.name} to cart?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Add to Cart',
          onPress: () => {
            addToCart(product);
            Alert.alert('Success', `${product.name} added to cart!`);
          },
        },
      ]
    );
  };

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        selectedCategory === item.id && styles.selectedCategory,
      ]}
      onPress={() => loadProductsByCategory(item.id)}
    >
      <Text
        style={[
          styles.categoryText,
          selectedCategory === item.id && styles.selectedCategoryText,
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  if (loading && !refreshing) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#3498db" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* Categories Filter */}
      <View style={styles.categoriesContainer}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity
            style={[
              styles.categoryItem,
              selectedCategory === null && styles.selectedCategory,
            ]}
            onPress={() => loadProductsByCategory(null)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === null && styles.selectedCategoryText,
              ]}
            >
              All Products
            </Text>
          </TouchableOpacity>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryItem,
                selectedCategory === category.id && styles.selectedCategory,
              ]}
              onPress={() => loadProductsByCategory(category.id)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category.id && styles.selectedCategoryText,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Products Count */}
      <View style={styles.productsHeader}>
        <Text style={styles.productsCount}>
          {products.length} product{products.length !== 1 ? 's' : ''} found
        </Text>
      </View>

      {/* Products List */}
      <FlatList
        data={products}
        renderItem={renderProductItem}
        keyExtractor={(item) => item.id ? item.id.toString() : Math.random().toString()}
        contentContainerStyle={styles.productsList}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No products found</Text>
            <Text style={styles.emptySubtext}>
              {searchQuery ? 'Try a different search term' : 'No products available'}
            </Text>
            <TouchableOpacity
              style={styles.retryButton}
              onPress={loadData}
            >
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#7f8c8d',
  },
  searchContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#dee2e6',
    borderRadius: 8,
    padding: 12,
    marginRight: 8,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  categoriesContainer: {
    backgroundColor: 'white',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2c3e50',
  },
  categoryItem: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  selectedCategory: {
    backgroundColor: '#3498db',
    borderColor: '#3498db',
  },
  categoryText: {
    color: '#495057',
    fontWeight: '500',
    fontSize: 14,
  },
  selectedCategoryText: {
    color: 'white',
  },
  productsHeader: {
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  productsCount: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500',
  },
  productsList: {
    padding: 16,
  },
  productCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  productColorBlock: {
    width: '100%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productEmoji: {
    fontSize: 40,
    textAlign: 'center',
  },
  productInfo: {
    padding: 16,
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  productPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#27ae60',
    marginBottom: 4,
  },
  productCategory: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 8,
    fontWeight: '500',
  },
  availabilityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  availabilityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  available: {
    backgroundColor: '#27ae60',
  },
  soldOut: {
    backgroundColor: '#e74c3c',
  },
  availabilityText: {
    fontSize: 14,
    fontWeight: '500',
  },
  availableText: {
    color: '#27ae60',
  },
  soldOutText: {
    color: '#e74c3c',
  },
  productDescription: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
    marginBottom: 8,
  },
  stockText: {
    fontSize: 12,
    color: '#adb5bd',
    fontStyle: 'italic',
  },
  addToCartButton: {
    backgroundColor: '#3498db',
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  disabledButton: {
    backgroundColor: '#bdc3c7',
  },
  addToCartText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 50,
  },
  emptyText: {
    fontSize: 18,
    color: '#6c757d',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#adb5bd',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
  },
  retryButtonText: {
    color: 'white',
    fontWeight: '600',
  },
});

export default CatalogScreen;