import 'package:flutter/widgets.dart';
import '../../domain/entities/cart.dart';
import '../../domain/entities/product.dart';
import '../../../../core/di/injection_container.dart';
import '../../data/models/hive_cart.dart';
import '../../domain/usecases/add_to_cart.dart';
import '../../domain/usecases/remove_from_cart.dart';
import '../../domain/usecases/clear_cart.dart';

// 1. The InheritedWidget
class CartProvider extends InheritedWidget {
  final Cart cart;
  final void Function(Product) addToCart;
  final void Function(Product) removeFromCart;
  final void Function() clearCart;

  const CartProvider({
    super.key,
    required this.cart,
    required this.addToCart,
    required this.removeFromCart,
    required this.clearCart,
    required super.child,
  });

  static CartProvider? of(BuildContext context) {
    return context.dependOnInheritedWidgetOfExactType<CartProvider>();
  }

  @override
  bool updateShouldNotify(CartProvider oldWidget) {
    return true;
  }
}

// 2. The StatefulWidget that holds the state
class CartState extends StatefulWidget {
  final Widget child;

  const CartState({super.key, required this.child});

  @override
  State<CartState> createState() => _CartStateState();
}

class _CartStateState extends State<CartState> {
  late Cart _cart;
  late AddToCart _addToCartUseCase;
  late RemoveFromCart _removeFromCartUseCase;
  late ClearCart _clearCartUseCase;

  @override
  void initState() {
    super.initState();
    try {
      _cart = getIt<Cart>();
    } catch (e) {
      // Fallback for dev if getIt isn't populated yet
      _cart = HiveCart();
    }

    _addToCartUseCase = AddToCart(_cart);
    _removeFromCartUseCase = RemoveFromCart(_cart);
    _clearCartUseCase = ClearCart(_cart);
  }

  void _addToCart(Product product) async {
    final result = await _addToCartUseCase(product);
    result.fold(
      (failure) => debugPrint('Error adding to cart: ${failure.message}'),
      (_) => setState(() {}),
    );
  }

  void _removeFromCart(Product product) async {
    final result = await _removeFromCartUseCase(product);
    result.fold(
      (failure) => debugPrint('Error removing from cart: ${failure.message}'),
      (_) => setState(() {}),
    );
  }

  void _clearCart() async {
    final result = await _clearCartUseCase();
    result.fold(
      (failure) => debugPrint('Error clearing cart: ${failure.message}'),
      (_) => setState(() {}),
    );
  }

  @override
  Widget build(BuildContext context) {
    return CartProvider(
      cart: _cart,
      addToCart: _addToCart,
      removeFromCart: _removeFromCart,
      clearCart: _clearCart,
      child: widget.child,
    );
  }
}
