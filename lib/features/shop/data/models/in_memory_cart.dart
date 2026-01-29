import 'package:fpdart/fpdart.dart';
import '../../../../core/error/failures.dart';
import '../../domain/entities/cart.dart';
import '../../domain/entities/cart_item.dart';
import '../../domain/entities/product.dart';

class InMemoryCart extends Cart {
  final List<CartItem> _items = [];

  @override
  List<CartItem> get items => List.unmodifiable(_items);

  @override
  double get totalAmount =>
      _items.fold(0, (sum, item) => sum + item.totalPrice);

  @override
  Future<Either<Failure, Unit>> addItem(Product product) async {
    final index = _items.indexWhere((item) => item.product.id == product.id);
    if (index >= 0) {
      _items[index] = _items[index].copyWith(
        quantity: _items[index].quantity + 1,
      );
    } else {
      _items.add(CartItem(product: product));
    }
    return const Right(unit);
  }

  @override
  Future<Either<Failure, Unit>> removeItem(Product product) async {
    final index = _items.indexWhere((item) => item.product.id == product.id);
    if (index >= 0) {
      if (_items[index].quantity > 1) {
        _items[index] = _items[index].copyWith(
          quantity: _items[index].quantity - 1,
        );
      } else {
        _items.removeAt(index);
      }
    }
    return const Right(unit);
  }

  @override
  Future<Either<Failure, Unit>> clear() async {
    _items.clear();
    return const Right(unit);
  }

  // Helper for testing restoration
  void restore(List<CartItem> items) {
    _items.clear();
    _items.addAll(items);
  }
}
