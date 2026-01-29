import 'package:fpdart/fpdart.dart';
import '../../../../core/error/failures.dart';
import '../../domain/entities/product.dart';
import '../../domain/repositories/shop_repository.dart';

class ShopRepositoryImpl implements ShopRepository {
  final List<Product> _products = [
    Product(
      id: '1',
      name: 'Smartphone',
      description: 'High-end smartphone with great camera.',
      price: 999.0,
      imageUrl:
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=60',
    ),
    Product(
      id: '2',
      name: 'Laptop',
      description: 'Powerful laptop for developers.',
      price: 1999.0,
      imageUrl:
          'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&auto=format&fit=crop&q=60',
    ),
    Product(
      id: '3',
      name: 'Headphones',
      description: 'Noise cancelling headphones.',
      price: 299.0,
      imageUrl:
          'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60',
    ),
    Product(
      id: '4',
      name: 'Smart Watch',
      description: 'Track your fitness and notifications.',
      price: 249.0,
      imageUrl:
          'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60',
    ),
  ];

  @override
  Future<Either<Failure, List<Product>>> getProducts() async {
    // Simulate network delay
    await Future.delayed(const Duration(milliseconds: 500));
    return Right(_products);
  }

  @override
  Future<Either<Failure, Product?>> getProductById(String id) async {
    await Future.delayed(const Duration(milliseconds: 200));
    try {
      final product = _products.firstWhere((p) => p.id == id);
      return Right(product);
    } catch (_) {
      return Left(const CacheFailure('Product not found'));
    }
  }
}
