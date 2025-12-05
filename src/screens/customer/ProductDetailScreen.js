import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert
} from 'react-native';
import { getProductImageColor } from '../../utils/imageUtils';

const ProductDetailScreen = ({ route, navigation }) => {
  const { product } = route.params;
  const backgroundColor = getProductImageColor(product);

  const addToCart = () => {
    Alert.alert(
      'Add to Cart',
      `Add ${product.name} to cart?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Add to Cart',
          onPress: () => {
            Alert.alert('Success', `${product.name} added to cart!`);
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Color block instead of image */}
      <View style={[styles.productColorBlock, { backgroundColor }]}>
        <Text style={styles.productEmoji}>
          {getProductEmoji(product)}
        </Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.productName}>{product.name}</Text>
        
        <View style={styles.priceContainer}>
          <Text style={styles.productPrice}>${parseFloat(product.price).toFixed(2)}</Text>
          <View style={[
            styles.availabilityBadge,
            product.availability === 'Available' ? styles.available : styles.soldOut
          ]}>
            <Text style={styles.availabilityText}>
              {product.availability}
            </Text>
          </View>
        </View>

        <View style={styles.categoryContainer}>
          <Text style={styles.categoryLabel}>Category:</Text>
          <Text style={styles.categoryValue}>{product.category_name}</Text>
        </View>

        <View style={styles.stockContainer}>
          <Text style={styles.stockLabel}>Stock Available:</Text>
          <Text style={styles.stockValue}>{product.stock_quantity} units</Text>
        </View>

        {product.description && (
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionLabel}>Description</Text>
            <Text style={styles.descriptionText}>{product.description}</Text>
          </View>
        )}

        <TouchableOpacity
          style={[
            styles.addToCartButton,
            product.availability !== 'Available' && styles.disabledButton
          ]}
          onPress={addToCart}
          disabled={product.availability !== 'Available'}
        >
          <Text style={styles.addToCartButtonText}>
            {product.availability === 'Available' ? 'Add to Cart' : 'Out of Stock'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

// Helper function for emojis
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  productColorBlock: {
    width: '100%',
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },
  productEmoji: {
    fontSize: 80,
  },
  content: {
    padding: 20,
  },
  productName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  productPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  availabilityBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  available: {
    backgroundColor: '#d5f4e6',
  },
  soldOut: {
    backgroundColor: '#fadbd8',
  },
  availabilityText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  categoryContainer: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  categoryLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6c757d',
    marginRight: 8,
  },
  categoryValue: {
    fontSize: 16,
    color: '#2c3e50',
  },
  stockContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  stockLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6c757d',
    marginRight: 8,
  },
  stockValue: {
    fontSize: 16,
    color: '#2c3e50',
  },
  descriptionContainer: {
    marginBottom: 30,
  },
  descriptionLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 16,
    color: '#6c757d',
    lineHeight: 24,
  },
  addToCartButton: {
    backgroundColor: '#3498db',
    padding: 18,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#bdc3c7',
  },
  addToCartButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default ProductDetailScreen;