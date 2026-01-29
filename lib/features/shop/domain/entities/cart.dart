import 'package:fpdart/fpdart.dart';
import '../../../../core/error/failures.dart';
import 'cart_item.dart';
import 'product.dart';

abstract class Cart {
  List<CartItem> get items;

  double get totalAmount;

  Future<Either<Failure, Unit>> addItem(Product product);

  Future<Either<Failure, Unit>> removeItem(Product product);

  Future<Either<Failure, Unit>> clear();
}
