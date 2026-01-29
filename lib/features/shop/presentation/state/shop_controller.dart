import 'package:flutter/foundation.dart';
import '../../domain/entities/cart.dart';
import '../../domain/entities/product.dart';
import '../../domain/repositories/shop_repository.dart';

class ShopController extends ChangeNotifier {
  final ShopRepository _repository;
  final Cart _cart;

  ShopController({required ShopRepository repository, required Cart cart})
    : _repository = repository,
      _cart = cart;

  List<Product> _products = [];
  bool _isLoading = false;

  List<Product> get products => _products;
  bool get isLoading => _isLoading;
  Cart get cart => _cart;

  Future<void> loadProducts() async {
    _isLoading = true;
    notifyListeners();

    try {
      final failureOrProducts = await _repository.getProducts();
      failureOrProducts.fold(
        (failure) => debugPrint('Error loading products: ${failure.message}'),
        (products) => _products = products,
      );
    } catch (e) {
      debugPrint('Unexpected error loading products: $e');
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  void addToCart(Product product) {
    _cart.addItem(product);
    notifyListeners();
  }

  void removeFromCart(Product product) {
    _cart.removeItem(product);
    notifyListeners();
  }

  void clearCart() {
    _cart.clear();
    notifyListeners();
  }
}
