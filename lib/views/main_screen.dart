import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:provider/provider.dart';
import '../viewmodels/catalog_viewmodel.dart';
import 'widgets/product_card.dart';

class MainScreen extends StatelessWidget {
  const MainScreen({super.key});

  @override
  Widget build(BuildContext context) {
    // Watch the ViewModel
    // Note: We expect CatalogViewModel to be provided above this widget (in main.dart)
    final catalogViewModel = context.watch<CatalogViewModel>();

    return Scaffold(
      appBar: AppBar(
        title: const Text('Catalog'),
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh),
            onPressed: () => catalogViewModel.loadProducts(),
          ),
        ],
      ),
      body: Builder(
        builder: (context) {
          if (catalogViewModel.isLoading) {
            return const Center(child: CircularProgressIndicator());
          }

          final products = catalogViewModel.products;

          if (products.isEmpty) {
            return Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Icon(
                    Icons.inventory_2_outlined,
                    size: 64,
                    color: Colors.grey,
                  ),
                  const SizedBox(height: 16),
                  Text(
                    'No products found',
                    style: Theme.of(context).textTheme.bodyLarge,
                  ),
                  const SizedBox(height: 16),
                  FilledButton.tonal(
                    onPressed: () => catalogViewModel.loadProducts(),
                    child: const Text('Refresh'),
                  ),
                ],
              ),
            );
          }

          return GridView.builder(
            padding: const EdgeInsets.all(16),
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2,
              childAspectRatio: 0.75,
              crossAxisSpacing: 16,
              mainAxisSpacing: 16,
            ),
            itemCount: products.length,
            itemBuilder: (context, index) {
              final product = products[index];
              return ProductCard(
                product: product,
                onTap: () {
                  context.go('/product/${product.id}', extra: product);
                },
              );
            },
          );
        },
      ),
    );
  }
}
