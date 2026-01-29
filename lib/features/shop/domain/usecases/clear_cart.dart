import 'package:fpdart/fpdart.dart';
import '../../../../core/error/failures.dart';
import '../entities/cart.dart';

class ClearCart {
  final Cart repository;

  ClearCart(this.repository);

  Future<Either<Failure, Unit>> call() {
    return repository.clear();
  }
}
