import 'product.dart';
import 'user.dart';

class MockData {
  static const User mockUser = User(
    id: '1',
    username: 'user',
    fullName: 'Test User',
    avatarUrl: 'https://robohash.org/user',
  );

  static const String mockPassword = 'password';

  static const List<Product> products = [
    Product(
      id: '1',
      title: 'Premium Wireless Headphones',
      description:
          'Experience high-fidelity sound with our premium noise-cancelling headphones. Designed for comfort and long listening sessions.',
      imageUrl:
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
      price: 299.99,
    ),
    Product(
      id: '2',
      title: 'Luxury Smart Watch',
      description:
          'Stay connected in style. Features health tracking, notifications, and water resistance up to 50m.',
      imageUrl:
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
      price: 449.00,
    ),
    Product(
      id: '3',
      title: 'Minimalist Sneakers',
      description:
          'Clean design meets everyday comfort. Breathable materials and a supportive sole make these perfect for daily wear.',
      imageUrl:
          'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1000&auto=format&fit=crop',
      price: 129.99,
    ),
    Product(
      id: '4',
      title: 'Modern Camera Kit',
      description:
          'Capture life\'s moments in stunning 4K. Includes lens kit and carrying case.',
      imageUrl:
          'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1000&auto=format&fit=crop',
      price: 899.00,
    ),
    Product(
      id: '5',
      title: 'Smartphone Pro Max',
      description:
          'The ultimate smartphone experience. 120Hz display, all-day battery life, and pro-grade camera system.',
      imageUrl:
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000&auto=format&fit=crop',
      price: 1199.00,
    ),
    Product(
      id: '6',
      title: 'Designer Backpack',
      description:
          'Stylish and functional. Multiple compartments for your laptop, tablet, and daily essentials.',
      imageUrl:
          'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000&auto=format&fit=crop',
      price: 189.99,
    ),
  ];
}
