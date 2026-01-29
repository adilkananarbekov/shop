import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../views/cart_screen.dart';

final cartBranch = StatefulShellBranch(
  routes: [
    GoRoute(path: '/cart', builder: (context, state) => const CartScreen()),
  ],
);
