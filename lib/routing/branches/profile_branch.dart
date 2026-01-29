import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../views/profile_screen.dart';

final profileBranch = StatefulShellBranch(
  navigatorKey: GlobalKey<NavigatorState>(debugLabel: 'shellProfile'),
  routes: [
    GoRoute(
      path: '/profile',
      builder: (context, state) => const ProfileScreen(),
    ),
  ],
);
