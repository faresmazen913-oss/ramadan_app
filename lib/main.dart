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

  @override
  void initState() {
    super.initState();
    _controller = WebViewController()
      ..setJavaScriptMode(JavaScriptMode.unrestricted)
      ..loadFlutterAsset('assets/www/index.html');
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
