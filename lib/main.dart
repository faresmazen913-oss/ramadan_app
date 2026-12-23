import 'dart:io';
import 'package:flutter/material.dart';
import 'package:webview_flutter/webview_flutter.dart';

void main() {
  runApp(const MaterialApp(
    debugShowCheckedModeBanner: false,
    home: RafeeqWebApp(),
  ));
}

class RafeeqWebApp extends StatefulWidget {
  const RafeeqWebApp({super.key});

  @override
  State<RafeeqWebApp> createState() => _RafeeqWebAppState();
}

class _RafeeqWebAppState extends State<RafeeqWebApp> {
  late final WebViewController _controller;
  final String liveUrl = 'https://faresmazen913-oss.github.io/ramadan_app/';

  @override
  void initState() {
    super.initState();
    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..setNavigationDelegate(
        NavigationDelegate(
          onWebResourceError: (WebResourceError error) {
            if (error.isForMainFrame ?? true) {
              _controller.loadFlutterAsset('assets/www/index.html');
            }
          },
        ),
      );
    _loadApp();
  }

  Future<void> _loadApp() async {
    try {
      final result = await InternetAddress.lookup('faresmazen913-oss.github.io')
          .timeout(const Duration(seconds: 3));
      if (result.isNotEmpty && result[0].rawAddress.isNotEmpty) {
        await _controller.loadRequest(
          Uri.parse('$liveUrl?v=${DateTime.now().millisecondsSinceEpoch}'),
        );
        return;
      }
    } catch (_) {}
    await _controller.loadFlutterAsset('assets/www/index.html');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: const Color(0xFF0A2E22),
      body: SafeArea(
        child: WebViewWidget(controller: _controller),
      ),
    );
  }
}
