import 'package:flutter_test/flutter_test.dart';
import 'package:pl_lessons/models/mock_data.dart';
import 'package:pl_lessons/viewmodels/auth_viewmodel.dart';

void main() {
  group('AuthViewModel', () {
    late AuthViewModel authViewModel;

    setUp(() {
      authViewModel = AuthViewModel();
    });

    test('initial state is logged out', () {
      expect(authViewModel.isLoggedIn, false);
      expect(authViewModel.currentUser, null);
    });

    test('login with default user succeeds', () async {
      final success = await authViewModel.login(
        MockData.mockUser.username,
        MockData.mockPassword,
      );

      expect(success, true);
      expect(authViewModel.isLoggedIn, true);
      expect(authViewModel.currentUser!.username, MockData.mockUser.username);
    });

    test('register adds user and logs in', () async {
      final success = await authViewModel.register(
        'Test User',
        'newuser',
        'newpassword',
      );

      expect(success, true);
      expect(authViewModel.isLoggedIn, true);
      expect(authViewModel.currentUser!.username, 'newuser');
      expect(authViewModel.currentUser!.fullName, 'Test User');
    });

    test('cannot register with existing username', () async {
      // First registration (or mock user exists)
      // Mock user 'user' exists.
      final success = await authViewModel.register(
        'Another User',
        'user', // Already exists
        'pass',
      );

      expect(success, false);
      expect(authViewModel.isLoggedIn, false);
      expect(authViewModel.errorMessage, isNotNull);
    });

    test('registered user can login', () async {
      // Register
      await authViewModel.register('New', 'brandnew', 'securepass');
      authViewModel.logout();
      expect(authViewModel.isLoggedIn, false);

      // Login
      final success = await authViewModel.login('brandnew', 'securepass');
      expect(success, true);
      expect(authViewModel.isLoggedIn, true);
      expect(authViewModel.currentUser!.username, 'brandnew');
    });
  });
}
