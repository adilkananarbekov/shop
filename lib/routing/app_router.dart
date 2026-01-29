import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../viewmodels/auth_viewmodel.dart';
import '../views/shell_scaffold.dart';
import 'branches/home_branch.dart';
import 'branches/cart_branch.dart';
import 'branches/profile_branch.dart';
import 'routes/auth_routes.dart';
import 'routes/product_routes.dart';

class AppRouter {
  final AuthViewModel authViewModel;

  AppRouter(this.authViewModel);

  late final GoRouter router = GoRouter(
    initialLocation: '/splash',
    refreshListenable: authViewModel,
    routes: [
      ...authRoutes,
      StatefulShellRoute.indexedStack(
        builder: (context, state, navigationShell) {
          return ShellScaffold(navigationShell: navigationShell);
        },
        branches: [homeBranch, cartBranch, profileBranch],
      ),
      ...productRoutes,
    ],
    redirect: (context, state) {
      final isLoggedIn = authViewModel.isLoggedIn;
      final isLoggingIn = state.uri.toString() == '/login';
      final isRegistering = state.uri.toString() == '/register';
      final isSplash = state.uri.toString() == '/splash';

      if (authViewModel.isLoading || isSplash) {
        return null;
      }

      if (!isLoggedIn && !isLoggingIn && !isRegistering) {
        return '/login';
      }

      if (isLoggedIn && (isLoggingIn || isRegistering)) {
        return '/';
      }

      return null;
    },
  );
}
