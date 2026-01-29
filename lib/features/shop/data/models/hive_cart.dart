import 'package:hive/hive.dart';
import '../../domain/entities/cart.dart';
import '../../domain/entities/cart_item.dart';
import '../../domain/entities/product.dart';
import 'package:injectable/injectable.dart';
import 'package:fpdart/fpdart.dart';
import '../../../../core/error/failures.dart';

@LazySingleton(as: Cart)
class HiveCart implements Cart {
  final Box<CartItem> _box;

  HiveCart() : _box = Hive.box<CartItem>('cart_box');

  @override
  List<CartItem> get items => _box.values.toList();

  @override
  double get totalAmount => items.fold(0, (sum, item) => sum + item.totalPrice);

  @override
  Future<Either<Failure, Unit>> addItem(Product product) async {
    try {
      final existingKey = _box.keys.firstWhere(
        (k) => _box.get(k)?.product.id == product.id,
        orElse: () => null,
      );

      if (existingKey != null) {
        final existingItem = _box.get(existingKey)!;
        await _box.put(
          existingKey,
          existingItem.copyWith(quantity: existingItem.quantity + 1),
        );
      } else {
        await _box.add(CartItem(product: product));
      }
      return const Right(unit);
    } catch (e) {
      return Left(CacheFailure(e.toString()));
    }
  }

  @override
  Future<Either<Failure, Unit>> removeItem(Product product) async {
    try {
      final existingKey = _box.keys.firstWhere(
        (k) => _box.get(k)?.product.id == product.id,
        orElse: () => null,
      );

      if (existingKey != null) {
        final existingItem = _box.get(existingKey)!;
        if (existingItem.quantity > 1) {
          await _box.put(
            existingKey,
            existingItem.copyWith(quantity: existingItem.quantity - 1),
          );
        } else {
          await _box.delete(existingKey);
        }
      }
      return const Right(unit);
    } catch (e) {
      return Left(CacheFailure(e.toString()));
    }
  }

  @override
  Future<Either<Failure, Unit>> clear() async {
    try {
      await _box.clear();
      return const Right(unit);
    } catch (e) {
      return Left(CacheFailure(e.toString()));
    }
  }
}
