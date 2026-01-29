import 'package:fpdart/fpdart.dart';
import '../../../../core/error/failures.dart';
import '../entities/cart.dart';
import '../entities/product.dart';

class RemoveFromCart {
  final Cart repository;

  RemoveFromCart(this.repository);

  Future<Either<Failure, Unit>> call(Product product) {
    return repository.removeItem(product);
  }
}
