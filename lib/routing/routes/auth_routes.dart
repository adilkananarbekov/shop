import 'package:go_router/go_router.dart';
import '../../views/splash_screen.dart';
import '../../views/login_screen.dart';
import '../../views/register_screen.dart';

final authRoutes = [
  GoRoute(path: '/splash', builder: (context, state) => const SplashScreen()),
  GoRoute(path: '/login', builder: (context, state) => const LoginScreen()),
  GoRoute(
    path: '/register',
    builder: (context, state) => const RegisterScreen(),
  ),
];
