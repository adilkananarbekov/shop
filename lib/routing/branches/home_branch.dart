import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../views/main_screen.dart';

final homeBranch = StatefulShellBranch(
  navigatorKey: GlobalKey<NavigatorState>(debugLabel: 'shellHome'),
  routes: [GoRoute(path: '/', builder: (context, state) => const MainScreen())],
);
