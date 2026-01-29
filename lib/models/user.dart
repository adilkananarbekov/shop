class User {
  final String id;
  final String username;
  final String fullName;
  final String avatarUrl;

  const User({
    required this.id,
    required this.username,
    required this.fullName,
    required this.avatarUrl,
  });

  User copyWith({
    String? id,
    String? username,
    String? fullName,
    String? avatarUrl,
  }) {
    return User(
      id: id ?? this.id,
      username: username ?? this.username,
      fullName: fullName ?? this.fullName,
      avatarUrl: avatarUrl ?? this.avatarUrl,
    );
  }
}
