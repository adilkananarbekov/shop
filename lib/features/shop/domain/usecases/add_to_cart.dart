import 'package:fpdart/fpdart.dart';
import '../../../../core/error/failures.dart';
import '../entities/cart.dart';
import '../entities/product.dart';

class AddToCart {
  final Cart repository;

  AddToCart(this.repository);

  Future<Either<Failure, Unit>> call(Product product) {
    return repository.addItem(product);
  }
}
