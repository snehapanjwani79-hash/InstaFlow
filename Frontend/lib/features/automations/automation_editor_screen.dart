import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../app/router.dart';
import '../../core/api/api_error.dart';
import '../../shared/widgets/app_text_field.dart';
import '../../shared/widgets/tactile_button.dart';
import '../../shared/widgets/tactile_card.dart';
import '../instagram/instagram_controller.dart';
import '../instagram/instagram_models.dart';
import 'automation_api.dart';
import 'automation_controller.dart';
import 'automation_models.dart';

class AutomationEditorRouteArgs {
  const AutomationEditorRouteArgs({this.account, this.selectedPost});
  final InstagramAccountModel? account;
  final PostMediaModel? selectedPost;
}

class AutomationEditorScreen extends ConsumerStatefulWidget {
  const AutomationEditorScreen(
      {super.key,
      this.existingAutomation,
      this.existingDefaultReply,
      this.account,
      this.selectedPost});
  final AutomationModel? existingAutomation;
  final DefaultReplyModel? existingDefaultReply;
  final InstagramAccountModel? account;
  final PostMediaModel? selectedPost;

  @override
  ConsumerState<AutomationEditorScreen> createState() =>
      _AutomationEditorScreenState();
}

class _AutomationEditorScreenState
    extends ConsumerState<AutomationEditorScreen> {
  late AutomationTriggerType _type;
  late TextEditingController _keyword;
  late TextEditingController _message;
  late TextEditingController _link;
  PostMediaModel? _post;
  bool _allPosts = false;
  bool _active = true;
  bool _saving = false;
  String? _error;
  DefaultReplyModel? _defaultReply;

  @override
  void initState() {
    super.initState();
    final item = widget.existingAutomation;
    final defaultReply = widget.existingDefaultReply;
    _type = item?.triggerType ??
        (defaultReply != null
            ? AutomationTriggerType.defaultReply
            : AutomationTriggerType.commentKeyword);
    _keyword = TextEditingController(text: item?.keyword ?? '');
    _message = TextEditingController(
        text: item?.replyMessage ?? defaultReply?.replyMessage ?? '');
    _link = TextEditingController(
        text: item?.targetUrl ?? defaultReply?.linkUrl ?? '');
    _active = item?.isActive ?? defaultReply?.enabled ?? true;
    _allPosts = item != null && item.postId == null;
    _post = widget.selectedPost;
    if (_post == null && item?.postId != null) {
      _post = PostMediaModel(
          id: item!.postId!,
          caption: item.postTitle,
          mediaType: MediaType.unknown);
    }
    if (_type == AutomationTriggerType.defaultReply)
      WidgetsBinding.instance.addPostFrameCallback((_) => _loadDefaultReply());
  }

  @override
  void dispose() {
    _keyword.dispose();
    _message.dispose();
    _link.dispose();
    super.dispose();
  }

  InstagramAccountModel? _currentAccount() {
    if (widget.account != null) return widget.account;
    final accounts =
        ref.read(instagramAccountsProvider).valueOrNull ?? const [];
    final existingId = widget.existingAutomation?.accountId;
    for (final account in accounts) {
      if (account.id == existingId) return account;
    }
    for (final account in accounts) {
      if (account.status == AccountStatus.connected) return account;
    }
    return null;
  }

  Future<void> _loadDefaultReply() async {
    final account = _currentAccount();
    if (account == null) return;
    try {
      final value =
          await ref.read(automationApiProvider).getDefaultReply(account.id);
      if (!mounted) return;
      setState(() {
        _defaultReply = value;
        _active = value.enabled;
        if (value.replyMessage.isNotEmpty) _message.text = value.replyMessage;
        _link.text = value.linkUrl ?? '';
      });
    } on ApiError catch (error) {
      if (mounted) setState(() => _error = error.message);
    }
  }

  Future<void> _save() async {
    setState(() => _error = null);
    final account = _currentAccount();
    if (account == null) {
      setState(() => _error = 'Connect an Instagram account first.');
      return;
    }
    if (account.status != AccountStatus.connected) {
      setState(() =>
          _error = 'Reconnect Instagram before saving an active automation.');
      return;
    }
    if (_message.text.trim().isEmpty) {
      setState(() => _error = 'Reply message is required.');
      return;
    }
    final keywordRule = _type == AutomationTriggerType.commentKeyword ||
        _type == AutomationTriggerType.dmKeyword;
    if (keywordRule && _keyword.text.trim().isEmpty) {
      setState(() => _error = 'Keyword is required.');
      return;
    }
    final commentRule = _type == AutomationTriggerType.commentKeyword ||
        _type == AutomationTriggerType.allComments;
    if (commentRule && !_allPosts && _post == null) {
      setState(() =>
          _error = 'Select an Instagram post or choose Apply to all posts.');
      return;
    }
    final linkError = _optionalLinkError(_link.text);
    if (linkError != null) {
      setState(() => _error = linkError);
      return;
    }
    setState(() => _saving = true);
    try {
      if (_type == AutomationTriggerType.defaultReply) {
        await ref.read(automationControllerProvider).saveDefaultReply(
              accountId: account.id,
              enabled: _active,
              replyMessage: _message.text.trim(),
              linkUrl: _link.text,
            );
      } else if (widget.existingAutomation != null) {
        final updated = widget.existingAutomation!.copyWith(
          replyMessage: _message.text.trim(),
          keyword: _keyword.text.trim(),
          targetUrl: _link.text.trim(),
          postId: _allPosts ? null : _post?.id,
          clearPostId: _allPosts,
        );
        await ref.read(automationControllerProvider).updateAutomation(updated);
        if (updated.isActive != _active)
          await ref
              .read(automationControllerProvider)
              .toggleStatus(updated.id, _active);
      } else {
        await ref.read(automationControllerProvider).createAutomation(
              accountId: account.id,
              triggerType: _type,
              replyMessage: _message.text.trim(),
              keyword: _keyword.text.trim(),
              postId: _allPosts ? null : _post?.id,
              targetUrl: _link.text.trim(),
              isActive: _active,
            );
      }
      if (!mounted) return;
      ScaffoldMessenger.of(context)
          .showSnackBar(const SnackBar(content: Text('Saved to InstaFlow.')));
      Navigator.of(context).pop();
    } on ApiError catch (error) {
      if (mounted)
        setState(() {
          _saving = false;
          _error = error.message;
        });
    } catch (_) {
      if (mounted)
        setState(() {
          _saving = false;
          _error = 'The backend could not save this automation.';
        });
    }
  }

  String? _optionalLinkError(String value) {
    final trimmed = value.trim();
    if (trimmed.isEmpty) return null;
    final uri = Uri.tryParse(trimmed);
    if (uri == null ||
        uri.scheme.toLowerCase() != 'https' ||
        uri.host.isEmpty ||
        uri.userInfo.isNotEmpty) {
      return 'Optional link must be a valid HTTPS URL, such as https://example.com.';
    }
    return null;
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.existingAutomation == null
            ? 'Create automation'
            : 'Edit automation'),
        leading: IconButton(
            icon: const Icon(Icons.arrow_back),
            onPressed: () => Navigator.of(context).pop()),
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child:
              Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            _typeSelector(theme),
            const SizedBox(height: 20),
            _accountCard(theme),
            const SizedBox(height: 16),
            _conditionalFields(theme),
            AppTextField(
                controller: _message,
                label: 'Reply message',
                hint: 'Write the message Meta should send',
                maxLines: 4,
                minLines: 3),
            const SizedBox(height: 16),
            AppTextField(
                controller: _link,
                label: 'Optional link (HTTPS)',
                hint: 'https://example.com'),
            const SizedBox(height: 16),
            SwitchListTile.adaptive(
                contentPadding: EdgeInsets.zero,
                title: const Text('Active after saving'),
                value: _active,
                onChanged: (value) => setState(() => _active = value)),
            if (_error != null) ...[
              const SizedBox(height: 8),
              Text(_error!, style: TextStyle(color: theme.colorScheme.error)),
            ],
            const SizedBox(height: 20),
            Row(children: [
              Expanded(
                  child: TactileButton(
                      outlined: true,
                      onPressed:
                          _saving ? null : () => Navigator.of(context).pop(),
                      child: const Text('Cancel'))),
              const SizedBox(width: 12),
              Expanded(
                  flex: 2,
                  child: TactileButton(
                      isLoading: _saving,
                      onPressed: _save,
                      child: const Text('Save automation'))),
            ]),
          ]),
        ),
      ),
    );
  }

  Widget _typeSelector(ThemeData theme) {
    final types = <(AutomationTriggerType, String, IconData)>[
      (
        AutomationTriggerType.commentKeyword,
        'Comment\nKeyword',
        Icons.chat_bubble_outline
      ),
      (AutomationTriggerType.dmKeyword, 'DM\nKeyword', Icons.send_outlined),
      (
        AutomationTriggerType.allComments,
        'All\nComments',
        Icons.mode_comment_outlined
      ),
      (AutomationTriggerType.defaultReply, 'Default\nReply', Icons.reply),
    ];
    return Container(
      padding: const EdgeInsets.all(4),
      decoration: BoxDecoration(
          color: const Color(0xFFF2ECEE),
          borderRadius: BorderRadius.circular(16)),
      child: Row(
          children: types
              .map((entry) => Expanded(
                      child: InkWell(
                    onTap: widget.existingAutomation != null
                        ? null
                        : () {
                            setState(() {
                              _type = entry.$1;
                              _error = null;
                            });
                            if (_type == AutomationTriggerType.defaultReply)
                              _loadDefaultReply();
                          },
                    child: Padding(
                        padding: const EdgeInsets.symmetric(vertical: 10),
                        child: Column(children: [
                          Icon(entry.$3,
                              color: _type == entry.$1
                                  ? theme.colorScheme.primary
                                  : theme.colorScheme.onSurfaceVariant),
                          const SizedBox(height: 4),
                          Text(entry.$2,
                              textAlign: TextAlign.center,
                              style: TextStyle(
                                  fontSize: 10,
                                  color: _type == entry.$1
                                      ? theme.colorScheme.primary
                                      : theme.colorScheme.onSurfaceVariant)),
                        ])),
                  )))
              .toList()),
    );
  }

  Widget _accountCard(ThemeData theme) {
    final account = _currentAccount();
    return TactileCard(
        padding: const EdgeInsets.all(14),
        child: Row(children: [
          Icon(Icons.camera_alt_outlined, color: theme.colorScheme.primary),
          const SizedBox(width: 10),
          Expanded(
              child: Text(
                  account == null
                      ? 'No connected Instagram account'
                      : '@${account.username}',
                  style: const TextStyle(fontWeight: FontWeight.w600))),
          if (account?.status == AccountStatus.reauthRequired)
            const Icon(Icons.warning_amber_rounded, color: Colors.orange),
        ]));
  }

  Widget _conditionalFields(ThemeData theme) {
    final commentRule = _type == AutomationTriggerType.commentKeyword ||
        _type == AutomationTriggerType.allComments;
    final keywordRule = _type == AutomationTriggerType.commentKeyword ||
        _type == AutomationTriggerType.dmKeyword;
    if (_type == AutomationTriggerType.defaultReply) {
      return Padding(
          padding: const EdgeInsets.only(bottom: 16),
          child: TactileCard(
            backgroundColor: const Color(0xFFFFFBEB),
            child: Row(children: [
              const Icon(Icons.schedule, color: Colors.orange),
              const SizedBox(width: 10),
              Expanded(
                  child: Text(
                      '${((_defaultReply?.cooldownSeconds ?? 86400) / 3600).round()}-Hour Cooldown Window (Read-Only)'))
            ]),
          ));
    }
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      if (commentRule) ...[
        SwitchListTile.adaptive(
            contentPadding: EdgeInsets.zero,
            title: const Text('Apply to all posts'),
            subtitle: const Text('Match comments on every eligible post.'),
            value: _allPosts,
            onChanged: (value) => setState(() => _allPosts = value)),
        if (!_allPosts)
          TactileCard(
              padding: const EdgeInsets.all(12),
              child: Row(children: [
                Expanded(
                    child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                      const Text('Instagram post',
                          style: TextStyle(fontWeight: FontWeight.w600)),
                      const SizedBox(height: 3),
                      Text(
                          _post?.caption ??
                              (_post == null
                                  ? 'Choose a post'
                                  : 'Selected post'),
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis),
                    ])),
                TextButton(
                    onPressed: () async {
                      final account = _currentAccount();
                      if (account == null) return;
                      final selected = await Navigator.of(context)
                          .pushNamed(AppRoutes.postPicker, arguments: account);
                      if (selected is PostMediaModel && mounted)
                        setState(() => _post = selected);
                    },
                    child: Text(_post == null ? 'Choose' : 'Change')),
              ])),
        const SizedBox(height: 16),
      ],
      if (keywordRule) ...[
        AppTextField(
            controller: _keyword,
            label: 'Keyword',
            hint: 'Matches normalized whole text',
            maxLength: 100),
        const SizedBox(height: 16),
      ],
    ]);
  }
}
