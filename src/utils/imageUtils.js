// Simple image utility - no images for now, just colored placeholders
export const getProductImage = (imagePath) => {
  // For now, we'll use null which will show the background color
  // This avoids any image loading issues
  return null;
};

// Alternative: If you want colored backgrounds instead
export const getProductImageColor = (product) => {
  const category = product.category_name?.toLowerCase() || '';
  
  if (category.includes('betta') || category.includes('fish')) {
    return '#3498db'; // Blue for fish
  } else if (category.includes('food')) {
    return '#27ae60'; // Green for food
  } else if (category.includes('tank')) {
    return '#e74c3c'; // Red for tanks
  } else if (category.includes('supplement')) {
    return '#9b59b6'; // Purple for supplements
  } else if (category.includes('filter') || category.includes('pump')) {
    return '#f39c12'; // Orange for equipment
  } else if (category.includes('tool')) {
    return '#34495e'; // Dark blue for tools
  } else if (category.includes('decoration')) {
    return '#e67e22'; // Light orange for decorations
  } else if (category.includes('conditioner')) {
    return '#1abc9c'; // Teal for water treatment
  } else {
    return '#95a5a6'; // Gray for others
  }
};