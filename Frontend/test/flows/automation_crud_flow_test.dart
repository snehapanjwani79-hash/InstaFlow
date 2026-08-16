import 'package:flutter_test/flutter_test.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:http/testing.dart';
import 'package:instaflow/core/api/api_client.dart';
import 'package:instaflow/core/api/api_error.dart';
import 'package:instaflow/core/config/app_config.dart';
import 'package:instaflow/features/automations/automation_api.dart';
import 'package:instaflow/features/automations/automation_controller.dart';
import 'package:instaflow/features/automations/automation_models.dart';

void main() {
  test('CRUD flow uses an injected API fake and preserves controller behavior',
      () async {
    final api = _FakeAutomationApi();
    final container = ProviderContainer(
        overrides: [automationApiProvider.overrideWithValue(api)]);
    addTearDown(container.dispose);
    final controller = container.read(automationControllerProvider);

    final created = await controller.createAutomation(
      accountId: 'account-1',
      triggerType: AutomationTriggerType.commentKeyword,
      keyword: 'portfolio',
      replyMessage: 'Check out our portfolio.',
      postId: null,
    );
    expect(created.keyword, 'portfolio');
    expect(created.isActive, isTrue);
    expect(created.appliesToAllPosts, isTrue);

    await expectLater(
      controller.createAutomation(
        accountId: 'account-1',
        triggerType: AutomationTriggerType.commentKeyword,
        keyword: 'portfolio',
        replyMessage: 'Duplicate guide attempt',
      ),
      throwsA(isA<ApiError>()
          .having((error) => error.isDuplicateKeyword, 'duplicate', isTrue)),
    );

    final paused = await controller.toggleStatus(created.id, false);
    expect(paused.isPaused, isTrue);
    final updated = await controller
        .updateAutomation(paused.copyWith(replyMessage: 'Updated reply.'));
    expect(updated.replyMessage, 'Updated reply.');
    await controller.archiveAutomation(created.id);
    expect((await container.read(automationListProvider.future)), isEmpty);
  });
}

class _FakeAutomationApi extends AutomationApi {
  _FakeAutomationApi()
      : super(
            client: ApiClient(
                config: const AppConfig(
                    apiBaseUrl: 'https://example.test',
                    clerkPublishableKey: '',
                    environment: 'test'),
                httpClient:
                    MockClient((_) async => throw UnimplementedError())));

  final List<AutomationModel> _items = [];
  int _nextId = 1;

  AutomationModel _make(
          {required String id,
          required String replyMessage,
          String? keyword,
          String? postId,
          AutomationStatus status = AutomationStatus.active}) =>
      AutomationModel(
        id: id,
        accountId: 'account-1',
        accountUsername: 'connected-account',
        triggerType: AutomationTriggerType.commentKeyword,
        status: status,
        replyMessage: replyMessage,
        keyword: keyword,
        postId: postId,
        createdAt: DateTime(2026),
        updatedAt: DateTime(2026),
      );

  @override
  Future<List<AutomationModel>> listAutomations(
          {String? accountId,
          AutomationStatus? status,
          AutomationTriggerType? triggerType}) async =>
      List.unmodifiable(_items);

  @override
  Future<AutomationModel> createAutomation(
      {required String accountId,
      required AutomationTriggerType triggerType,
      required String replyMessage,
      String? keyword,
      String? postId,
      String? targetUrl,
      bool isActive = true}) async {
    if (_items.any((item) =>
        item.keyword == keyword && item.status != AutomationStatus.archived)) {
      throw ApiError.duplicateKeyword(keyword: keyword ?? '');
    }
    final item = _make(
        id: 'rule-${_nextId++}',
        replyMessage: replyMessage,
        keyword: keyword,
        postId: postId,
        status: isActive ? AutomationStatus.active : AutomationStatus.paused);
    _items.add(item);
    return item;
  }

  @override
  Future<AutomationModel> updateAutomation(AutomationModel model) async {
    final index = _items.indexWhere((item) => item.id == model.id);
    _items[index] = model.copyWith(updatedAt: DateTime(2026));
    return _items[index];
  }

  @override
  Future<AutomationModel> toggleStatus(String id, bool makeActive) async {
    final index = _items.indexWhere((item) => item.id == id);
    _items[index] = _items[index].copyWith(
        status: makeActive ? AutomationStatus.active : AutomationStatus.paused);
    return _items[index];
  }

  @override
  Future<void> archiveAutomation(String id) async {
    final index = _items.indexWhere((item) => item.id == id);
    _items[index] = _items[index].copyWith(status: AutomationStatus.archived);
  }
}
