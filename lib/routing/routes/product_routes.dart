import 'package:go_router/go_router.dart';
import '../../views/product_details_screen.dart';
import '../../models/product.dart';

final productRoutes = [
  GoRoute(
    path: '/product/:id',
    builder: (context, state) {
      final product = state.extra as Product;
      return ProductDetailsScreen(product: product);
    },
  ),
];
